// Motion (motion.dev) — the same team and engine behind Framer Motion, used
// here framework-free: a native ES module import, no React, no bundler.
//
// ---------------------------------------------------------------------------
// THE ONE RULE IN THIS FILE
// ---------------------------------------------------------------------------
// Motion may only ever *decorate* content that is already on screen. It must
// never be what decides whether content is visible.
//
// Four earlier attempts at "hide in CSS, reveal on scroll" each shipped
// invisible content when the reveal step didn't run — the observer never
// fired, the animation never advanced, or a `transition-all` pinned the
// element at its start value. So the order here is deliberate and load-bearing:
//
//   1. The HTML and CSS render everything fully visible. Always.
//   2. Motion is imported. If that import fails, we return — and because
//      nothing has been hidden yet, the page is simply un-animated, not blank.
//   3. Only AFTER a successful import do we hide anything, one element at a
//      time, immediately before animating it back in.
//   4. A watchdog clears every inline style we set, unconditionally, after a
//      few seconds. Whatever went wrong, the page ends up visible.
//
// Every step of that chain fails toward "visible", never toward "blank".
// ---------------------------------------------------------------------------
(async function () {
  'use strict';

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return; // The HTML already shows the finished state.

  var motion = null;
  try {
    // Vendored locally (assets/js/vendor/) rather than pulled from a public
    // CDN: no third-party runtime dependency, no extra DNS/TLS handshake, and
    // it keeps working on a network that blocks jsDelivr.
    motion = await import('./vendor/motion.min.js');
  } catch (e) {
    return; // Nothing was hidden. The page is complete and static.
  }
  if (!motion || !motion.animate || !motion.inView) return;

  var animate = motion.animate;
  var inView = motion.inView;
  var SPRING = [0.16, 1, 0.3, 1];

  // Everything this file touches, so the watchdog can hand it all back.
  var touched = [];
  function claim(el) {
    touched.push(el);
    return el;
  }
  function releaseAll() {
    for (var i = 0; i < touched.length; i++) {
      var el = touched[i];
      el.style.opacity = '';
      el.style.transform = '';
      el.style.filter = '';
    }
    touched.length = 0;
  }
  // Unconditional. Not in a .then(), not in a callback that might not run.
  setTimeout(releaseAll, 4000);

  // -------------------------------------------------------------------------
  // 1. Count-up statistics
  // -------------------------------------------------------------------------
  // The final value is already in the HTML, so a stat never renders as "0".
  document.querySelectorAll('[data-counter]').forEach(function (el) {
    var value = parseInt(el.getAttribute('data-counter'), 10) || 0;
    var suffix = el.getAttribute('data-counter-suffix') || '';
    var done = false;

    function showFinal() {
      done = true;
      el.textContent = value + suffix;
    }

    inView(
      el,
      function () {
        if (done) return;
        var driver = { v: 0 };
        animate(driver, { v: value }, {
          duration: 1.4,
          easing: SPRING,
          onUpdate: function () {
            if (!done) el.textContent = Math.round(driver.v) + suffix;
          },
        });
      },
      { amount: 0.5 }
    );

    // A counter frozen mid-tween at "37+" is worse than no animation at all.
    setTimeout(showFinal, 2600);
  });

  // (Per-section entrance reveals were removed: one orchestrated moment, the
  // checkpoint tracker below, lands better than a fade on every grid.)

  // -------------------------------------------------------------------------
  // 3. The checkpoint tracker
  // -------------------------------------------------------------------------
  // The four inspection stages fill along their rail as the section is
  // reached, the way a shipment clears checkpoints. This is the site's one
  // signature interaction, and it is built from what the business actually
  // does rather than from an effect looking for a home.
  //
  // Note the order, which is the same discipline as the reveals above:
  // `is-armed` (which empties the rail) is added INSIDE the observer, one
  // frame before `is-tracking` animates it back. Until the section is reached
  // the rail is drawn full and every checkpoint is legible, so a failure here
  // leaves a finished diagram rather than an empty one.
  document.querySelectorAll('[data-tracker]').forEach(function (tracker) {
    var run = false;
    inView(
      tracker,
      function () {
        if (run) return;
        run = true;
        tracker.classList.add('is-armed');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            tracker.classList.add('is-tracking');
          });
        });
      },
      { amount: 0.4 }
    );
    // Whatever happened, the rail ends up drawn.
    setTimeout(function () {
      tracker.classList.remove('is-armed');
      tracker.classList.add('is-tracking');
    }, 4000);
  });

})();
