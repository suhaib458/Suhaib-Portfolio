# Portfolio Content Maintenance Guide

All portfolio content lives in typed TypeScript files under `src/data/` so you can update information without editing UI components.

## 1. Personal Info, Academic Year & Public CV
Edit `src/data/profile.ts`:
- **Academic Standing**: Update `academicYear` and `academicYearShort` as you advance.
- **Contact & Socials**: Update `email`, `social.linkedin`, or `social.github`.
- **Portrait**: Replace `public/images/suhaib-portrait.jpg` (or change `profile.portrait.src`). Keep the image local so the code-formed portrait reveal runs entirely in the browser.
- **Public CV Download**: Place a public-safe PDF in `public/cv/` and set `cv.approved: true` and `cv.path: "/cv/your-file.pdf"`.

## 2. Skills & Workflow Stages
Edit `src/data/skills.ts`:
- Update `skillGroups` to add/remove technologies or adjust English/Arabic labels.
- Keep `pipelineStageId` linked to one of the stages in `aiPipelineStages`.

## 3. Projects & Live Links
Edit `src/data/projects.ts`:
- Add or update entries in `projects`.
- Set `featured: true` for top editorial spreads, or `false` for the grid below.
- To publish a live demo button for a project, set `liveUrl` and `liveUrlApproved: true`.

## 4. Certificates & Badges
Edit `src/data/certificates.ts`:
- Place new badge/certificate images in `public/images/badges/`.
- Add a new `CertificateEntry` object with exact `title`, `issuer`, `type`, `category`, `issueDate`, `expiryDate` (if applicable), `credentialId`, `url`, `imagePath` (or `null` for an issuer placeholder), and honest `verificationStatus`.

## 5. Services
Edit `src/data/services.ts`:
- Toggle `visible: false` to hide a service without deleting it.
- Edit English and Arabic titles or descriptions directly.

## 6. Contact delivery
The form posts to `/api/contact`, which validates fields and sends through FormSubmit to `profile.email`. The recipient must activate the first FormSubmit confirmation email. This is not a mailto form. Check the Inbox and Spam folders for activation, then send a test and verify receipt. No API key is stored in the browser. The route enforces an origin check, field/body size limits, a honeypot, and a best-effort per-instance 60-second cooldown; provider filtering supplements these controls. A provider acceptance does not guarantee inbox delivery. Changing the recipient or public domain may require activation again.
