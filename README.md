# Ka Kur App

A lightweight, responsive landing page for "Ka Kur App", in Khasi and English. The site is built with static HTML, CSS, and JavaScript.

## Site preview

![Desktop preview of the Ka Kur App website](screenshots/site-desktop.png)

## Features

- Khasi and English language switch
- Light theme by default, with a dark theme option
- Responsive app overview and screenshot gallery
- Project timeline and links to Instagram Reels (no third-party embeds)
- Call to action linking to the clan-details submission form
- Security headers configured in `_headers`

### App screenshots

These are the app screens featured in the landing page:

<p>
  <img src="Kur-App-Screenshots/Kur-App-Screenshot-1.webp" alt="Ka Kur App surname search screen" width="180">
  <img src="Kur-App-Screenshots/Kur-App-Screenshot-2.webp" alt="Ka Kur App clan connections screen" width="180">
  <img src="Kur-App-Screenshots/Kur-App-Screenshot-3.webp" alt="Ka Kur App relationship details screen" width="180">
</p>

## Run locally

No build step or package installation is required. Serve the project root over HTTP:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Serve the files instead of opening `index.html` directly, so the root-relative asset and image paths resolve correctly.

## Deploy online

Make sure the deployment includes `index.html`, `_headers`, `assets/`, `Kur-App-Screenshots/`, `favicon.ico`, and `favicon.svg`.

The page references the regular CSS and JavaScript files in `assets/`; The `.gz` files are kept as copies but are not referenced by the page.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
