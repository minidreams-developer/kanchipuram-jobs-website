# Kanchipuram Jobs Website

## Font Family Specification

The website uses the following font families:

| Font family | Usage | Status |
|---|---|---|
| Geist | Main website font for headings, paragraphs, navigation, buttons, and footer content | Active |
| Geist Mono | Monospace font loaded by the application | Available, but not used in the main homepage UI |
| Playfair Display | Referenced for a decorative badge style in CSS | Not imported; the browser uses a fallback serif font |

The website uses different font weights and styles, including Regular, Medium, Semibold, Bold, Extra Bold, and Italic.

## Homepage Image Specification

| Section / Asset | Original dimensions | Website display dimensions or behavior |
|---|---:|---|
| Hero desktop: `GoldenHourattheTempleCampus.png` | 1671 x 941 px | Full background; minimum section height 680 px |
| Hero mobile: `kanchipuram-job-mobile.jpg` | 1672 x 941 px | Full background; minimum section height 740 px |
| Google Play button | 158 x 48 px | 158 x 48 px |
| App Store button | 158 x 48 px | 158 x 48 px |
| How It Works background: `Kanchipuram-working.png` | 1672 x 941 px | Background image inside an approximately 522 x 560 px card |
| How It Works phone images | 363 x 687, 508 x 827, 485 x 817, and 484 x 763 px | Responsive image; maximum 92% of the card area |
| About section carousel images | 485 x 817, 464 x 797, and 418 x 808 px | Desktop container: up to 520 x 460 px |
| Job Seeker carousel images | 485 x 817, 464 x 797, 418 x 808, and 798 x 1344 px | Desktop: approximately 440 x 540 px; mobile: approximately 300 x 400 px |
| Recruiter carousel images | 485 x 815, 458 x 824, 426 x 836, 511 x 850, 446 x 806, and 484 x 763 px | Desktop: approximately 440 x 540 px |
| Why Choose - Job Seekers | 825 x 941 px | Responsive image container: 280 px or 320 px height |
| Why Choose - Recruiters | 840 x 941 px | Responsive image container: 280 px or 320 px height |
| Job category images | Approximately 1312-1470 px wide | Mobile image box: 160 x 160 px; desktop image box: 175 x 170 px |
| FAQ image: `FAQ.jpeg` | 1200 x 896 px | Maximum display area: 420 x 300 px |
| Navbar logo | 5399 x 3396 px | Approximately 65 px high on desktop |
| Footer logo | 5850 x 3680 px | Approximately 180 x 56 px on mobile and 200 x 62 px on desktop |

## Notes

- The listed dimensions are based on the current source assets and responsive CSS configuration.
- Background images use `cover`, so the visible crop may change depending on the screen size.
- Carousel images use responsive sizing and `object-contain` to preserve their original aspect ratio.
