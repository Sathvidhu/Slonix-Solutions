# Slonix Solutions

Slonix provides solar PV design, BIM and VDC, CAD drafting, and engineering documentation support from Bengaluru.

Run the website locally with the locked dependencies.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the production site or `npm run preview` to serve that build locally.

The homepage uses the logo palette, `#FD300A` and `#FEFEFE`. Scrolling scrubs the supplied construction clip, draws the building systems, and installs the rooftop solar array on one timeline. The chapter buttons jump to each stage. With reduced motion enabled, they show a still view of each stage.

## Enquiry form

The form uses the Vercel Function at `/api/enquiry`. Configure `RESEND_API_KEY`, `ENQUIRY_FROM`, and `ENQUIRY_TO` as server-side environment variables for email delivery.

Use `npm run build -- --mode review` for a static review with the email-draft form.
