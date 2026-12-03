# Studio Gallery

I wanted to rethink this project a bit. A static portfolio for artists. Open `index.html` directly in a browser.

## Add Your Work

Set the gallery name and optional artist credit in `gallery-works.js`. Add images to an `assets/` folder and add entries to the `works` array:

```js
{
  title: "Work title",
  category: "Illustration",
  medium: "Digital painting",
  description: "A short note about the work.",
  images: [
    { src: "assets/work-title.webp", alt: "Describe the artwork." }
  ]
}
```

The first image is the cover. Add more images to show a series or include a `link` with an `href` and `label` to link to the full project. The category filters come from the catalog.

Use image paths relative to `index.html`. Encode spaces as `%20` and hash signs as `%23`.
