# SPB Tribute and Foundation

A Next.js tribute site for S. P. Balasubrahmanyam.

## Run locally

Use Node.js 20.9 or newer on a supported Node.js release.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production

Use a Next.js-compatible host with the repository root as the project directory. The application has no required environment variables. Use `npm ci` to install, `npm run build` to build, and `npm start` to preview or serve the Node.js production build. Run `npm run lint` separately before committing. The [Next.js deployment guide](https://nextjs.org/docs/app/getting-started/deploying) lists the available hosting options.

## Asset permissions

The supplied IvyOra binary and raw design exports are local-only. The published build bundles the OFL-licensed Cormorant Garamond fallback for the biography text, and the original face is used only if it is installed on the viewer's device. Keep third-party font license notices with the distributed font files. Confirm public-use permission for the assignment's photography, movie posters, and branding before making the repository or deployment public. [Ivy Foundry web license](https://ivyfoundry.com/licensing/web/)

## Issues resolved

| Issue | Resolution and how to verify |
| --- | --- |
| Hero posters were clipped too deeply and shifted out of place across breakpoints. | The carousel uses native scroll snapping and a curved edge. Phones center one poster, tablets show three evenly spaced cards, and the 1440px poster group uses the measured Figma dimensions. Drag the gallery to check alignment. |
| DevTools selected the carousel wrapper instead of the ellipse. | Each curve is a separate `data-carousel-ellipse` element. Use the element picker just inside the curved fill to select it and inspect its box. |
| The portrait had seams and Legacy had wide side gaps. | The portrait uses the same image for its wide edges and fades as one section. The Legacy gallery extends to both page edges. Check both at a viewport wider than 1440px. |
| Text and posters appeared at different times on reload, and poster movement competed with quick resizes. | The hero shares one entrance fade and preloads its display fonts. The carousel pauses its advance during active resizing. Reload and drag the responsive viewport across phone, tablet, and desktop sizes. |
| The desktop type and some hover states differed from the design. | The desktop Awards lines use 86px boxes, the Events title keeps its 935 × 156px box with a slightly heavier stroke, and the outlined Legacy actions have a higher-contrast hover state. The footer social icons use their brand colors on hover. |

## Steps we took

1. Compared the site with the supplied Figma measurements and screen recordings. Used 1440px as the desktop reference and checked narrower widths separately.
2. Isolated the carousel scrolling, curve hit areas, wide-image seams, and reveal timing. Reproduced the responsive sizing issues with Chrome viewport emulation.
3. Matched the measured desktop boxes, made both curves selectable in DevTools, and tested the carousel transitions and hover states in the browser.
4. Prepared the first commit by excluding design exports, local credentials, generated files, and the supplied font binary. Checked the files Git would include for common secret patterns and audited the locked dependencies.

For a quick release check, run lint and a production build, then open the production preview. Check the mobile navigation, both carousel loops, the 1440px measurements, and keyboard focus on the main links. Buttons with visual feedback only still need approved destinations before they can perform those actions.
