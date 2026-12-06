# CIMS — Campus Internship Management System

CIMS is a CSE 326 group project for managing the student internship process. Students can explore opportunities, prepare resumes, check requirements and track applications. Faculty can review submissions, approve applications and monitor internship progress.

## Features

- Student, faculty and administrator workspaces
- Student profiles with education, skills and academic details
- Internship search, filters and saved opportunities
- Company information and published role requirements
- Resume builder with print and PDF options
- Requirement checklists before applying
- CV readiness reports with skill gaps and preparation guidance
- Faculty review, approval and simulated company referrals
- Ten-stage application tracking, documents and milestones
- Evaluations, sample certificates and reports
- Responsive layout and light/dark themes

## Technologies

HTML, CSS, JavaScript and React are used for the interface. Tailwind supports styling, Chart.js displays charts, and Babel compiles JSX in the browser. Application records use localStorage, while uploaded documents use IndexedDB.

## Project files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Main page with the complete interface and embedded React JSX |
| `styles.css` | Layout, typography, colours and responsive styles |
| `script.js` | Readiness scoring and workflow logic |
| `tailwind.config.cjs` | Theme and Tailwind settings |
| `scripts/package.cjs` | Static site packaging |
| `preview.cjs` | Local preview server |
| `test-core.cjs` | Automated workflow and scoring tests |

Netlify runs `npm run build` and publishes `dist/`. The build copies the public site files, generates Tailwind CSS, and bundles the browser libraries from the locked npm dependencies. No separate source or vendor directories are needed to build from a fresh checkout.

## Run locally

Requires Node.js 20 or later.

```sh
npm ci
npm start
```

`npm start` packages the site and serves the same files Netlify publishes. Open `http://127.0.0.1:5173` in a browser.

To rebuild and run the tests:

```sh
npm run build
npm test
```

## Workflow

A student creates a profile, reviews an opportunity and submits an application with a resume and academic details. Faculty review the submission and record an approval or feedback. Approved applications can move through referral, offer, internship progress, evaluation and completion stages.

## Project scope

CIMS is a browser-based prototype. Records are shared between demo roles within the same browser and site; they are not synchronized across devices. Referrals and certificates are demonstration records. Actual employer applications are completed through official company portals.

CV readiness uses local rules to assess declared skills, resume completeness and academic-profile completeness. It does not predict selection or read uploaded PDFs. The Campus Guide provides prepared responses.

## Team

| Member | Responsibility |
| --- | --- |
| Bikram Jit Singh | UI/UX and HTML |
| Takshak Sharma | CSS and responsive design |
| Harsh Srivastava | JavaScript and application functionality |

## References

- [LPU placement information](https://www.lpu.in/placements.php/)
- [Amazon role requirements](https://www.amazon.jobs/en/jobs/10611128/software-dev-engineer-i-amazon-university-talent-acquisition)
- [TCS hiring information](https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring)
- [Infosys internships](https://www.infosys.com/careers/internships.html)

Employer requirements and availability may change. Third-party libraries retain their license notices.
