# From Our Oven

A small website for home-baked Filipino breads, pastries and custom cakes, made for friends and family only (not a shop).

## What's on it

- **Breads & Pastries**: pandesal, Spanish rolls, coconut buns, ensaymada, pandeciosa, roti bun, monay, sans rival and siopao. Instead of prices, each card shows roughly what the ingredients for one batch usually cost.
- **Custom Cake Builder**: pick shape (round / square), size, sponge, fillings and cream, add a name, age and up to three hobbies (or type your own). A picture of the cake is drawn automatically from the choices. You can copy the request as text to send by message, or save the picture as PNG.

## Editing

Everything lives in three files: `index.html`, `style.css`, `script.js`.

- Breads, descriptions and ingredient costs: `PASTRIES` at the top of `script.js`.
- Cake options (sponges, fillings, creams, hobbies): `OPTIONS` in `script.js`.
- Currency: `CURRENCY` at the top of `script.js` (currently Kč).

## Running locally

Open `index.html` in a browser, or run a tiny server:

```
python -m http.server 5178
```

## Publishing

Hosted with GitHub Pages from the `main` branch (Settings → Pages → Deploy from branch → `main` / root).
