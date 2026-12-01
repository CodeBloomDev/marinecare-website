# Marinecare brand asset

Copy this folder to `src/components` in another React project. Import `Brand` from `marinecare-brand-asset/Brand` and import `marinecare-brand-asset/brand.theme.scss` once in the app's global stylesheet. The PNG is the source artwork; `brandPaths.ts` contains its traced vector shapes.

The website's `src/components/Brand` uses `logo-cropped.png` from the original PNG and `logo-footer.png` for the transparent, white-lettered footer variant. These PNG colors are fixed, unlike the traced SVG theme colors.

Customize the colors and spacing in `brand.theme.scss` for the destination background.
