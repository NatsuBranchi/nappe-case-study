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

Open the Pistachio product, inspect its details, then return to the collection. Try the demo bag with no personal details.

## A design decision

Each of the four products gets one readable page and one reveal rather than a single long interactive sequence.

## Scope and limitations

No checkout, payment, stock or fulfillment integration.

The brand is invented. I chose its character, its light and the gesture that reveals it, and built it with Claude Code.
Asset provenance and redistribution should be reviewed before making this copy public. The repository does not grant blanket rights to bundled third-party components.

One of four sites in the Cinematic Website Workflow project. The others: [Serra Alba](https://github.com/NatsuBranchi/serra-alba-case-study), [Kasumi](https://github.com/NatsuBranchi/kasumi-case-study), [Armet](https://github.com/NatsuBranchi/armet-case-study).
