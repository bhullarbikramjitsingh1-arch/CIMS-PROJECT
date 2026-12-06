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

HTML, CSS, JavaScript and React are used for the interface. Tailwind supports styling, Chart.js displays charts, and Babel compiles JSX. Application records use localStorage, while uploaded documents use IndexedDB.

## Project files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Main page with the complete interface and embedded React JSX |
| `styles.css` | Layout, typography, colours and responsive styles |
| `script.js` | Generated theme, readiness and workflow logic |
| `src/` | Component modules, workflow rules and scoring logic |
| `assets/` | Company logos and images |
| `vendor/` | Bundled libraries |
| `scripts/` | Build and packaging scripts |
| `preview.cjs` | Local preview server |
| `test-core.cjs` | Automated workflow and scoring tests |

The build reads the interface from `index.html` and the logic from `src/`. It also updates `src/original.html` as a synchronized copy of the current page and extracts the interface into `src/compiled-source.jsx`.

## Run locally

Requires Node.js 20 or later.

```sh
npm start
```

Open `http://127.0.0.1:5173` in a browser.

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

Employer requirements and availability may change. Company logos belong to their respective owners. Third-party libraries retain their license notices.