# Florence D. Albano | Interactive Portfolio

A responsive, single-page portfolio site built with HTML, CSS, and vanilla JavaScript. It is designed to be lightweight, easy to update, and straightforward to publish using GitHub Pages or any static website host.

## Included features

- Responsive navigation and mobile menu
- Interactive dotted globe with a pointer-following Philippines home-base label
- Global availability statement for remote work, onsite roles, hybrid work, and relocation
- Scroll-linked career timeline with progress indicator and active role markers
- Project filters and expandable case-study modals
- Screenshots from the supplied portfolio presentation
- Interactive operations dashboard preview with department filters and 6/12-month trend control
- Animated, tilting and swipe-to-flip profile ID card using the supplied portrait
- Recognisable Excel, Power BI, Google Sheets, Google Forms, AWS, Google Analytics, and Jotform logos via Simple Icons CDN
- Interactive service-costing sandbox using clearly labelled illustrative inputs
- Skills, education, and professional development sections
- Email copy action and CV download
- No server, database, build step, or API key required

## Run locally

1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For a local web-server preview, open a terminal in the extracted folder and run:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

The website can also be opened directly from `index.html`. A local server is recommended for a more consistent preview.

## Publish with GitHub Pages

1. Create a new public GitHub repository for the portfolio.
2. Upload the contents of this folder to the repository root. Keep the `assets` folder in the same location as `index.html`.
3. Open the repository's **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/ (root)` folder, then save.
6. GitHub Pages will provide the published website address after deployment.

## Before publishing

- Confirm the LinkedIn URL in `index.html`.
- Confirm that the email address is the preferred public contact.
- The portfolio intentionally does not display a phone number because the supplied CV and presentation contained different phone numbers.
- The profile card identifies gender as Female, as requested. The full date of birth is not displayed on the public portfolio for identity-safety reasons.
- The portfolio uses "Philippines" as the location, as requested, without publishing a street address or city.
- Confirm the employer names, role dates, and public wording before sharing the site externally.
- The downloadable CV is `assets/Florence_Albano_CV.docx`. Replace it with a newer CV whenever the CV is updated.

## Data and confidentiality notes

- The 54% branch revenue increase and approximate 32% average revenue per visit improvement are presented as outcomes from the Office Manager role. The underlying revenue and visit figures are not displayed.
- Operational staffing visualisations and service-pricing sandbox inputs are illustrative only. They are not actual employer costs, prices, payroll, headcount, or patient records.
- The Power BI survey, Excel bike sales, and SQL layoffs examples are portfolio or learning projects. They are not employer datasets.
- No patient information or identifiable staff data is included.
- The website does not contain a backend contact form. Visitors can contact Florence using the email and LinkedIn links.

## Design references

The visual direction was informed by public GitHub portfolio examples that use an interactive globe, structured project cards, responsive layouts, and motion with restraint. This website was implemented independently with lightweight HTML, CSS, and JavaScript rather than copying an existing repository.

- [Black4315/portfolio25](https://github.com/Black4315/portfolio25)
- [rapha-pro/portfolio](https://github.com/rapha-pro/portfolio)
- [Maher-Elmair/3D-Portfolio](https://github.com/Maher-Elmair/3D-Portfolio)

## File structure

```text
Florence_Albano_Portfolio_Website/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── Florence_Albano_CV.docx
    ├── florence-profile.webp
    ├── powerbi-survey.webp
    ├── excel-bike-sales.webp
    ├── weather-dashboard.webp
    ├── smart-calculator.webp
    ├── task-board.webp
    └── modern-invader.webp
```


## Interactive sample dashboard

The operations dashboard preview uses fictional values created for demonstration. Filters allow visitors to change the service line and reporting period. It is not a representation of actual clinic revenue, patient data, employer performance, or confidential reports.

## Brand logos

Product marks are loaded from [Simple Icons](https://simpleicons.org/) using its documented CDN format. An internet connection is required to load these logo images; labels remain visible if the CDN cannot be reached.
