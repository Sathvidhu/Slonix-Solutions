# Slonix Solutions

**Building skills for the real world.**

Slonix Solutions is an education and training company based in Bengaluru, India, focused on practical learning in technology, engineering, and design. Its learning approach connects technical knowledge with hands-on practice, helping learners develop skills for their career goals.

## About Slonix

Slonix's mission is to make high-quality learning more accessible through technology. With an emphasis on applying concepts, exploring professional tools, and developing project-based skills, Slonix encourages learners to turn curiosity into practical capability.

## Programs

The website presents learning opportunities across four areas:

- **AI & Data:** Artificial Intelligence, Machine Learning, and Data Science.
- **Software Development:** Full Stack and MERN Stack Development.
- **Engineering & BIM:** AutoCAD and Revit Architecture.
- **Design & Business:** Digital Marketing and related creative and business skills.

## Project-Based Learning

The website features sample project briefs that illustrate how learning can be applied:

- **Analytics Dashboard:** Explore a dataset and communicate findings through visual insights.
- **Architectural Study:** Develop a studio model and present design choices through organized drawings.
- **Responsive Web Application:** Build a learning planner with accessible navigation and interactive features.

These are illustrative learning examples, rather than a portfolio of completed Slonix or student projects.

## Website Languages

- **JavaScript (JSX):** Interactive features and user interface components.
- **HTML:** Page structure and content.
- **CSS:** Visual design, responsive layouts, and animations.

## Contact

- **Website:** [slonixsolutions.in](https://slonixsolutions.in/)
- **Email:** [slonixbim.team@gmail.com](mailto:slonixbim.team@gmail.com)
- **Phone:** [+91 8431752365](tel:+918431752365)
- **Office:** [BHIVE Workspace HSR 27th Main](https://maps.app.goo.gl/28VR1idDHwAdj7S66), Bengaluru, India.

## Home hero

Keep the engineering background video muted, autoplaying, inline, and continuously looping. Use the poster as the loading and playback fallback.

## Engineering site enquiry form

The engineering site sends enquiries through the Vercel Function at `/api/enquiry`.
Set these server-side variables in the Vercel project:

- `RESEND_API_KEY` — Resend credentials with sending access.
- `ENQUIRY_FROM` — a sender on a domain verified in Resend.
- `ENQUIRY_TO` — the approved Slonix enquiries inbox.

Use a Vercel preview or linked Vercel development session to test delivery.
For a static client review, use `npm run build -- --mode review` to show the email-draft form. Use the standard build for Vercel so the form submits to the enquiry function.

Use `utm_source`, `utm_medium`, and `utm_campaign` on campaign links to include their labels in production enquiry emails. Place the query string before the service fragment, for example `/?utm_source=linkedin&utm_medium=outreach&utm_campaign=solar-installers#service/solar-pv-design`.
