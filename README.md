# NAPPÉ

A small shop site for four invented cosmetics shaped like pastries. It has to make you want the product and still let you find it, read about it and choose it.

![The NAPPÉ home page: a macaron, a lip gloss, a perfume and a blush in front of the brand name](media/home.jpg)

**[Open the site](https://natsubranchi.github.io/nappe-case-study/)**, in English or Italian.

## What to try

1. Scroll the home page: the four products open one after another.
2. Open a product page and read its details.
3. Add something to the bag. It is a demonstration: there are no prices or payments, and nothing is sold.

## Why it is useful

A launch page often shows a beautiful film and hides the range. Here each product has one short reveal and one clear page, so a visitor can reach any of the four from the first screen.

- **Films only where they explain the object.** Each one shows how that product opens.
- **Works without motion.** People who turn animations off get still pictures.
- **Light on phones.** Smaller pictures are served to small screens.

![The same home page on a phone](media/phone.jpg)

## Run it and test it

It is plain HTML, CSS and JavaScript, with no build step:

```sh
python -m http.server 8760
node --test
```

The tests open every page and check that no file is missing, nothing is requested from other sites and the bag says it is a demonstration.

## How it was made

I chose the brand's character, the light and the way each product opens, and built the site with Claude Code. Stills and films were rendered in Blender on my own computer. The first drawings of three of the products came from Z-Image-Turbo (Apache-2.0) and were cut out with BiRefNet (MIT).

NAPPÉ is one of four sites in my Cinematic Website Workflow. The other three are private and I can show them on request.

Code: [MIT](LICENSE). Name, texts, pictures and films: all rights reserved. Fonts: SIL Open Font License, with their licences in `assets/fonts`.
