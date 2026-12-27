# Nexcent — MID Frontend Assignment

**Student ID suffix:** 043  
**Assigned folder:** ODD  
**Stack:** HTML5, CSS3, Bootstrap 5.3.3, small vanilla JavaScript enhancement

## Run directly

1. Extract the entire ZIP file.
2. Open the `Nexcent_ODD_043` folder.
3. Double-click `index.html` to open it in a modern web browser.

বাংলা: ZIP extract করে folder-এর `index.html` খুললেই website দেখা যাবে। Internet, Node.js, npm install বা build command লাগবে না। শুধু HTML file আলাদা করে সরাবেন না; `assets` folder-টিও পাশে রাখবেন।

You can also open this folder in VS Code and use Live Server. This is optional.

## Files

```text
Nexcent_ODD_043/
  index.html
  README.md
  assets/
    css/style.css
    js/main.js
    fonts/                  Local Inter fonts, weights 400–700
    images/                 Original Figma illustrations, logos and photographs
    vendor/bootstrap/       Local Bootstrap CSS and JavaScript
  licenses/                 Bootstrap and Inter license notices
```

## Design implementation

The supplied ODD Figma archive and its accompanying eight-page PDF were reviewed. The main **Landing Page** Figma frame is 1440 × 4376. Its complete page provides the structure, including the footer cut off in the PDF overview.

The Figma main frame and PDF show different headers. This implementation follows the **main Figma frame**: Home, Service, Feature, Product, Testimonial, FAQ, Login and Sign up. The PDF overview instead shows Home, Features, Community, Blog, Pricing and Register Now. These are alternative source layouts; they have not been combined into an invented header.

Included sections:

- Header and responsive Bootstrap navigation
- Hero with the original vector illustration and source pagination appearance
- Seven client logos
- Three community membership cards
- Pixelgrade feature section
- Four source statistics
- Footer-design feature section
- Tim Smith testimonial and customer logos
- Three source blog cards
- Demo call to action
- Complete footer, social icons and email field

The original text, statistics, names, photographs and copyright year are retained. Latin placeholder paragraphs already present in the supplied design are reproduced to preserve the assignment. No new customer records, statistics, articles, testimonials or business claims have been added. The page is built from HTML elements, Bootstrap layout classes and custom CSS; it is not a screenshot of the design.

## Frontend interactions and scope

- The Bootstrap mobile menu opens and closes. Selecting an available navigation link closes it; Escape closes it and returns focus to the menu button.
- Existing in-page sections have working anchor links. Register, Sign up and Get a Demo lead to the source email field; they do not create an account or book an appointment.
- Login, Readmore and subscription submission remain unavailable because the supplied materials contain no associated pages, article bodies, API or subscription service. They preserve their visual appearance without simulating success.
- FAQ, Pricing, support labels and social icons have no supplied destination. No additional content or unrelated external profile links have been invented.
- Only one hero slide is provided. The three source dots are visual indicators; no duplicate or fabricated slides are added.
- The email input uses `type="email"` and email autofill. No address is stored or transmitted.

## Responsiveness and accessibility

Bootstrap's responsive container, grid, columns, navbar and collapse component are used throughout. Custom media queries adapt the typography, illustration sizing, statistics, cards and footer around Bootstrap breakpoints, including narrow phone widths. Images resize within their layout. The page includes a skip link, labelled navigation and input, heading hierarchy, image alternatives, visible keyboard focus and reduced-motion support.

## Verification

The delivered source was checked for HTML parsing and nesting, duplicate IDs, local asset references, fragment targets, SVG XML validity, embedded SVG paths, image decoding, font file headers, CSS parsing, JavaScript syntax, absence of runtime network dependencies and ZIP integrity. The environment's browser preview relay was unavailable; visual rendering and mobile interaction could not be verified in a browser here. This is a verification limit, not a claim of pixel-perfect browser testing.

## Sources and licenses

- Design and design assets: instructor-supplied ODD Figma file and `Responsive Landing Page Design.pdf`.
- Bootstrap 5.3.3: https://getbootstrap.com/ — MIT license in `licenses/bootstrap-MIT.txt`.
- Inter: https://rsms.me/inter/ — SIL Open Font License in `licenses/inter-OFL.txt`; local font binaries supplied via the Fontsource Inter package.

Bootstrap is bundled with this project. No CDN, external font request, package installation or build process is required at runtime.
