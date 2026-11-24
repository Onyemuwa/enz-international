# Image credits

All photographs are from [Unsplash](https://unsplash.com), used under the
[Unsplash License](https://unsplash.com/license): free for commercial use, no
permission needed and no attribution required. They are credited here anyway,
because knowing where a file came from matters when you want to replace it.

| File | Photographer | Unsplash photo | Shows |
|---|---|---|---|
| `hero-factory.webp` | Lalit Kumar | `photo-1610891015188-5369212db097` | Industrial textile factory, machinery and pipes |
| `sourcing.webp` | Timelab | `photo-1590497008432-598f04441de8` | Shipping port, stacked containers and cranes |
| `quality-inspection.webp` | TECNIC Bioprocess Solutions | `photo-1747999827332-163aa33cd597` | A man measuring a metal component |
| `factory-setup.webp` | Homa Appliances | `photo-1716194583732-0b9874234218` | Large machine in a factory with people working on it |
| `markets-port.webp` | Timelab | `photo-1590496793907-4d66e2994b4d` | Container ship being loaded by cranes |
| `ind-construction.webp` | Zoshua Colah | `photo-1763950865873-41f63536825b` | Metal pipes and tubes stacked indoors |
| `ind-machinery.webp` | Homa Appliances | `photo-1716191299980-a6e8827ba10b` | Blue industrial robot arm in a factory |
| `ind-consumer.webp` | EqualStock | `photo-1741176505800-caaa3a52631a` | Workers sewing textiles in a factory |
| `ind-commodities.webp` | Dominik Vanyi | `photo-1523848309072-c199db53f137` | Excavators at a mining area |

Each is served as WebP at roughly the size it renders — about 1.9 MB across all
ten, versus roughly 6 MB if the same photographs were shipped as JPEG.

## These are stock. Replace them when you can.

A genuine photograph of your own operation will always outperform stock,
because buyers can tell the difference — and on a sourcing firm's site, "we are
actually there" is the entire pitch. A phone photo taken on a real supplier
visit beats a professionally shot stranger's factory.

To swap one: drop the new file into this folder and update the matching `src`
in [`_content/images.js`](../../_content/images.js), then run
`node _generate-static.mjs` and rebuild the CSS. Keep the same aspect ratio as
the `size` note in that file, or the crop will shift.

## One image is deliberately not stock

The founder portrait. [`_content/founder.js`](../../_content/founder.js) renders
an initials monogram instead.

Stock scenery is honest — a photograph of a container terminal shows a
container terminal, whoever took it. A stock photograph of a *person* placed
beside a real founder's name shows a stranger and asserts that it is them.
That is a different claim, and not one to ship on a live company site. Set
`photo` in that file to a real portrait and the monogram is replaced.

## Equipment photos

The product photographs on the equipment page are real photographs of that type of machine or process, taken from Pexels (Pexels License: free for commercial use, no attribution required). The links below open each original; the photographer is named on that page. They show a machine of that type, not a unit ENZ has inspected. Replace them with supplier or site photographs when you have them (see `_content/equipment.js`).

| File | Pexels photo |
|---|---|
| `aluminium-profile-extrusion-line.webp` | [pexels.com/photo/33369528](https://www.pexels.com/photo/33369528/) |
| `sanitaryware-slip-casting-glazing-line.webp` | [pexels.com/photo/6611182](https://www.pexels.com/photo/6611182/) |
| `animal-feed-pellet-line.webp` | [pexels.com/photo/15875194](https://www.pexels.com/photo/15875194/) |
| `grain-milling-processing-line.webp` | [pexels.com/photo/2496592](https://www.pexels.com/photo/2496592/) |
| `rice-maize-milling-line.webp` | [pexels.com/photo/5262428](https://www.pexels.com/photo/5262428/) |
| `edible-oil-pressing-refining-line.webp` | [pexels.com/photo/28371338](https://www.pexels.com/photo/28371338/) |
| `fruit-vegetable-processing-line.webp` | [pexels.com/photo/11679691](https://www.pexels.com/photo/11679691/) |
| `dairy-processing-packaging-line.webp` | [pexels.com/photo/5953737](https://www.pexels.com/photo/5953737/) |
| `corrugated-carton-production-line.webp` | [pexels.com/photo/31112254](https://www.pexels.com/photo/31112254/) |
| `flexographic-printing-press.webp` | [pexels.com/photo/41088462](https://www.pexels.com/photo/41088462/) |
| `pouch-sachet-forming-line.webp` | [pexels.com/photo/4820837](https://www.pexels.com/photo/4820837/) |
| `household-plastics-production-line.webp` | [pexels.com/photo/15336632](https://www.pexels.com/photo/15336632/) |
| `plastic-injection-moulding-machine.webp` | [pexels.com/photo/32972128](https://www.pexels.com/photo/32972128/) |
| `plastic-recycling-pelletizing-line.webp` | [pexels.com/photo/39839944](https://www.pexels.com/photo/39839944/) |
| `garment-cut-and-sew-production-line.webp` | [pexels.com/photo/31019572](https://www.pexels.com/photo/31019572/) |
| `weaving-loom-line.webp` | [pexels.com/photo/18484117](https://www.pexels.com/photo/18484117/) |
| `circular-flat-knitting-line.webp` | [pexels.com/photo/36872372](https://www.pexels.com/photo/36872372/) |

Kept from the earlier selection (also real photographs of that kind of line, from Pexels): `concrete-block-paver-making-machine`, `gypsum-plasterboard-production-line`, `nonwoven-bag-pp-woven-sack-production-line` and `pet-bottle-blow-moulding-line`. The individual photographer for these four was not recorded when they were chosen.

## Photographs supplied by the founder

`visit-supplier-meeting`, `visit-factory-floor` and `visit-supplier-office` are the
founder's own photographs from supplier visits in China, supplied for use on this site.
They show identifiable people. Make sure each person shown is happy for their
photograph to be published before the site goes public.
