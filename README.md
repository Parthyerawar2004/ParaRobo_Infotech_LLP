# ParaRobo Infotech LLP — Official Website

Static multi-page website built with **Plain HTML5, CSS3, and Vanilla JavaScript** for **ParaRobo Infotech LLP (Nagpur)**.

## Project Structure
```text
pararobo-website/
├── index.html          # Home (3D Hero Logo, Scaling Timeline, Process, Tech Stack)
├── services.html       # Interactive Hub-and-Spoke Services Map
├── about.html          # Mission, Vision, Teams, Clients
├── projects.html       # Enterprise Solutions (Alpha, Canary, ExamRobo)
├── courses.html        # Training & Upskilling Catalog
├── careers.html        # Core Values, Open Roles, Benefits
├── contact.html        # Nagpur Office Info, Contact Form & FAQ Accordion
├── vercel.json         # Clean URL routing for Vercel
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── global.css
│   └── pages.css
├── js/
│   ├── main.js
│   ├── faq.js
│   └── form.js
└── assets/
    ├── images/
    │   └── logo-pararobo.png
    └── icons/
        └── pararobo-mark.svg
```

## Deploying to Vercel
1. Push the `pararobo-website/` contents to a GitHub repository.
2. Import the repository in **Vercel**.
3. Keep Framework Preset as **Other** (no build command or output directory needed).
4. Click **Deploy**.

## Connecting Live Contact Form Submissions
Open `js/form.js` and paste your **Formspree** or **Web3Forms** endpoint into `FORM_ENDPOINT`.
