MEDICAL COVER KENYA — FIVE-STEP LEAD FUNNEL

FILES
- index.html: website and Netlify Forms detection form
- styles.css: website and responsive funnel styles
- script.js: five-step form, validation and submission
- privacy.html / terms.html: legal pages (still contain [insert ...] placeholders for the business email and legal name - complete and have them reviewed before publishing)
- 404.html, robots.txt, netlify.toml: not-found page, crawler rules and security headers
- Contact: phone +254 706 855633 and WhatsApp https://wa.me/254706855633 are used in the contact section, footer, noscript note and legal pages. Search for 254706855633 to change them.
- Each submission includes a "reference" field (MCK-...) that is shown to the visitor and stored in Netlify, so staff can look it up.
- The form works without the jsDelivr phone selector (it falls back to basic number checking). On success it pushes an "enquiry_submitted" event to dataLayer and calls gtag/fbq if those tags are installed.

BACKEND: NETLIFY FORMS
This project uses Netlify Forms as the first lead-capture backend. No API key or separate database is needed for the initial version.

DEPLOY
1. Keep all files in the same project folder.
2. Push the folder to your GitHub repository, or drag the folder into Netlify Deploys.
3. Deploy the site to Netlify. Netlify scans the static HTML and detects the form named "medical-cover-kenya-leads".
4. In the Netlify site dashboard, open Forms and confirm that "medical-cover-kenya-leads" appears. If it does not, check that form detection is enabled for the site and trigger a fresh deploy.
5. In Forms, configure an email notification to the business inbox that should receive new enquiries.
6. Submit a real test enquiry from the published HTTPS website. Confirm it appears in Forms and that the notification arrives.
7. Restrict dashboard access to authorised staff. Export leads only to approved systems and avoid sharing spreadsheets publicly.

IMPORTANT
- Form submissions do not work when opening index.html directly as a file. They require the deployed Netlify website; hosts without Netlify Forms (for example Vercel or GitHub Pages) will reject the submission.
- The browser validates required fields, Kenyan mobile format, benefit selection and consent. Netlify receives the submitted fields through a POST request.
- Netlify Forms is the initial storage/notification layer; it is not yet a full CRM, automated lead distributor, quote engine or insurer integration.
- The enquiry collects no diagnoses or medical records. Do not add health details without a separate lawful basis, appropriate safeguards and a reviewed process.
- The privacy.html and terms.html pages contain placeholders. Fill in the legal business identity, privacy contact, actual partner categories/names, hosting/subprocessor details and retention period before public launch. Obtain Kenyan data-protection/legal review.
- Consent is required to respond to and refer the enquiry to relevant providers/intermediaries. Optional marketing updates have a separate unticked checkbox.
- Check current Netlify plan, form limits, notification settings, privacy terms and international data-transfer implications before relying on it for production leads.
