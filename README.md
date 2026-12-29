# NAPPÉ

A fictional cosmetics storefront where a pastry-case metaphor introduces four products through distinct short reveal scenes.

[Home page](index.html) · [Example product page](pistachio.html) · [Browser checks](QA.md)

## Preview

![Desktop preview of the concept](evidence/preview-1440.jpg)

[Mobile preview](evidence/preview-390.jpg) · [Verification notes](QA.md)

## Try it locally

Requires Python 3. Open http://localhost:8760. Run the server from this folder, not a neighboring project.

```sh
python -m http.server 8760
```

Open a product, add it to the bag, then change the quantity or empty it. The bag stays in your browser and is sent nowhere.

## A design decision

Each of the four products gets one readable page and one reveal rather than a single long interactive sequence.

## Scope and limitations

No prices, checkout, payment or stock: the bag is a demonstration and nothing is sold.

The brand is invented. I chose its character, its light and the gesture that reveals it, and built it with Claude Code.
## Where the pictures come from

Products and ingredients were generated on my own computer with Z-Image-Turbo and cut out with BiRefNet (MIT); the pages now show stills and films rendered in Blender from those designs (`assets/v5`). Older frames in `assets/frames`, no longer used by the pages, came from Wan 2.2. Z-Image-Turbo and Wan 2.2 are released under Apache-2.0. Font licences are next to the fonts, in `assets/fonts`.

One of four sites in the Cinematic Website Workflow project. The others: [Serra Alba](https://github.com/NatsuBranchi/serra-alba-case-study), [Kasumi](https://github.com/NatsuBranchi/kasumi-case-study), [Armet](https://github.com/NatsuBranchi/armet-case-study).

## Rights

The code and texts are mine, shown here to be read. No open licence is granted; third-party parts keep their own.
