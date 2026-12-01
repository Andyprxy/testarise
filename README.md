# Arise Operations and Projects

Static corporate website for arise-op.co.za. The homepage introduces the company and links to four divisions. The consultancy page groups nine services under four navigable categories. All content is delivered as HTML with local images and shared styles.

## Deploy to the existing GitHub Pages site

1. Extract the ZIP into your **local AriseOperations repository root**, alongside its existing Git metadata. The archive starts directly with index.html, CNAME and assets/. Overwrite matching site files when prompted.
2. Open that repository in GitHub Desktop. Review the changed files, commit and push to the branch already published by GitHub Pages.
3. In the repository’s Pages settings, confirm that the publication source serves the repository root and that the custom domain is arise-op.co.za. The supplied CNAME is preserved. No build command or package installation is needed.
4. After publication open the homepage, visit a division from the dropdown and follow its enquiry button. Check that the division is selected and the correct services appear.

To preview locally, run `python -m http.server 8000` in the extracted repository root and open http://localhost:8000/. Navigation and assets use document-relative paths. The custom 404 uses a deployment-specific base URL.

## Content and layout

- Each folder with index.html is a public route. The homepage and custom 404 page sit at the root.
- Edit the HTML in the relevant route. Headers, footers and SEO metadata are present in each page so they work without a client-side rendering step. Update repeated navigation across all pages when links change.
- assets/css/styles.css carries the original design cascade, including the original breakpoint and brand adjustments. components.css and responsive.css define multipage components and their mobile layouts.
- assets/js/navigation.js handles the mobile menu and keyboard dismissal. main.js updates the year and maps legacy homepage fragments. Native HTML details elements support FAQs and category navigation remains usable without scripting.
- assets/js/config.js contains public company details, channels and division/service choices. contact.js reads these settings to prepare drafts. When contact details change, also update the visible HTML, direct contact links, form fallback and organisation metadata. Domain changes also require updated canonicals, sharing URLs, robots.txt, sitemap.xml and CNAME.
- Replace images inside assets/images/ by subject. Maintain both widths wherever a small WebP variant appears in srcset. Update descriptive alt text, credits and sharing metadata when the image subject changes. Site typography uses the original system font stack.

## Adding a division

Copy a division folder to a new clean route. Update its heading, service descriptions, images, enquiry query parameter, breadcrumb, title, description, canonical, Open Graph tags and JSON-LD. Add its link to the homepage, directory, header dropdowns, related divisions, footers and sitemap. Add a matching division key and service list in config.js, then update the static division options and fallback service groups on the contact page.

## Enquiries

The contact page accepts a division slug in the query string, e.g. /contact/?division=environmental-consultancy. Email and WhatsApp actions prepare a draft for review in the visitor’s app. The visitor sends it there. A copy-text fallback is included. Without JavaScript, direct channel links and the native email form remain available. The website has no database, analytics, stored form entries, webhook or private credentials. Any future server integration needs a separate scope and revised privacy text.

## Information for client confirmation

- Confirm the exact scope of Water and Rehabilitation Systems, including advisory deliverables and any design, implementation or ongoing operational responsibilities. Confirm geographic coverage, technical leads, specialist registrations and division-specific project references before publishing such details.
- The corporate headline and introduction are proposed positioning. The housing and transport vision and property objectives remain attributed to student services. A formal change to company-wide vision or mission needs client approval.
- Ownership, CIDB Grade 1, CSD registration, company registration, leadership and the accommodation figure are transcribed from the supplied company site. Confirm their currency before relying on them for procurement. The accommodation figure is specific to student housing.
- Confirm residence availability, accreditation, rates, routes and schedules directly with the company.

## Image credits

The Arise logo, student campaign, transport image, cleaning illustration and managing director photograph originate from the supplied repository. Environmental imagery illustrates subject matter. It does not represent Arise personnel or completed contracts.

- Theewaterskloof Reservoir satellite image, July 2018. NASA Earth Observatory / Joshua Stevens, using USGS Landsat data. https://science.nasa.gov/earth/earth-observatory/cape-towns-reservoirs-rebound-92428/
- Aerial photograph of the Chickasha wastewater treatment plant. USGS, public domain. https://www.usgs.gov/media/images/aerial-drone-photograph-showing-chickasha-wastewater-treatment-plant
- Scientist recording observations at a stream sampling site. USGS, public domain. https://www.usgs.gov/media/images/usgs-scientist-records-information-a-sampling-site
- Water sampling on the Missouri River floodplain. USGS, public domain. https://www.usgs.gov/media/images/water-sampling-floodplain-missouri-river

## Test repository
Publish this edition in the testarise repository. The canonical URLs identify production. This preview includes no CNAME and its pages request no indexing. Leave the test repository custom domain field empty.

The homepage uses an AI-generated project-planning illustration. The woodland stream image is an AI-assisted adaptation of the credited USGS stream photograph. Both are illustrative.
