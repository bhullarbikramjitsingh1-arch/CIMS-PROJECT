/* theme.js */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Segoe UI', 'Arial', 'sans-serif'],
        heading: ['Segoe UI', 'Arial', 'sans-serif']
      },
      colors: {
        brand: {
          50: '#edf1f7',
          100: '#dce5f1',
          200: '#becde2',
          300: '#a2b5d0',
          400: '#819abb',
          500: '#6b85aa',
          600: '#566e91',
          700: '#465d7e',
          800: '#394d6a',
          900: '#303f57',
          950: '#222d3e'
        },
        navy: {
          800: '#303c51',
          900: '#273347',
          950: '#1c2637'
        }
      }
    }
  }
};

;
/* readiness.js */
(function (root) {
  'use strict';

  const presets = {
    'Frontend developer': {
      interest: 'Software & web',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git']
    },
    'Backend developer': {
      interest: 'Software & web',
      skills: ['Java', 'Python', 'SQL', 'Node.js', 'Git']
    },
    'Software engineer': {
      interest: 'Software & web',
      skills: ['Java', 'C++', 'Python', 'Data structures', 'Algorithms', 'Git']
    },
    'Data analyst': {
      interest: 'Data & AI',
      skills: ['Python', 'SQL', 'Excel', 'Pandas', 'Statistics']
    },
    'Cloud / DevOps': {
      interest: 'Software & web',
      skills: ['Linux', 'Docker', 'Python', 'Git', 'AWS']
    },
    'QA / testing': {
      interest: 'Software & web',
      skills: ['Testing', 'JavaScript', 'SQL', 'Communication']
    },
    'Cybersecurity': {
      interest: 'Software & web',
      skills: ['Networking', 'Linux', 'Python', 'Security fundamentals']
    },
    'UI/UX designer': {
      interest: 'Design',
      skills: ['Figma', 'Research', 'Prototyping', 'Accessibility']
    }
  };
  const groups = {
    'amazon-sde': [['Programming', 'C++', 'C', 'Python', 'Java', 'Perl'], ['Object-oriented design', 'Object-oriented design', 'OOP'], ['Algorithms', 'Algorithms', 'Algorithm design'], ['Data structures', 'Data structures', 'DSA'], ['Problem solving', 'Problem solving'], ['Complexity analysis', 'Complexity analysis', 'Big O']],
    'tcs-nqt': [['Programming preparation', 'Java', 'Python', 'C++', 'C'], ['Reasoning preparation', 'Reasoning'], ['Numerical preparation', 'Aptitude', 'Mathematics'], ['Communication preparation', 'Communication']],
    'infosys-winter': [['Programming preparation', 'Java', 'Python', 'C++'], ['Database preparation', 'SQL'], ['Version control preparation', 'Git'], ['Communication preparation', 'Communication']],
    'infosys-summer': [['Analysis preparation', 'Analysis', 'Excel'], ['Research preparation', 'Research'], ['Communication preparation', 'Communication']]
  };
  function validGrade(u) {
    return u.cgpa !== '' && u.cgpa !== undefined && u.cgpa !== null && ['4', '10', '100'].includes(String(u.gradeScale || 10)) && Number.isFinite(Number(u.cgpa)) && Number(u.cgpa) >= 0 && Number(u.cgpa) <= Number(u.gradeScale || 10);
  }
  function gradeLabel(u) {
    return validGrade(u) ? Number(u.cgpa) + ' / ' + (u.gradeScale || 10) : u.gpa > 0 ? u.gpa + ' / 4 (legacy GPA)' : 'Not provided';
  }
  function has(text, term) {
    const normalize = x => String(x || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const a = normalize(text),
      b = normalize(term);
    let at = a.indexOf(b);
    while (at >= 0) {
      const before = a[at - 1] || '',
        after = a[at + b.length] || '';
      if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after)) return true;
      at = a.indexOf(b, at + 1);
    }
    return false;
  }
  function academicChecks(u, job) {
    const out = [{
      label: 'Reported academic score',
      value: gradeLabel(u),
      status: validGrade(u) ? 'Recorded' : 'Add score'
    }];
    if (job.id === 'amazon-sde') {
      out.push({
        label: 'Published graduation batch: 2025 or 2026',
        value: u.graduationYear || 'Not provided',
        status: ['2025', '2026'].includes(String(u.graduationYear)) ? 'Matches declared batch' : 'Review requirement'
      });
      out.push({
        label: 'Relevant computing degree',
        value: (u.degree || '') + ' · ' + (u.branch || ''),
        status: 'Verify full criteria'
      });
    }
    if (job.id === 'tcs-nqt') {
      out.push({
        label: 'Drive status',
        value: 'Registration closed',
        status: 'Closed'
      });
      [['Class 10 percentage', u.tenthPercent], ['Class 12 percentage', u.twelfthPercent]].forEach(([label, v]) => out.push({
        label,
        value: v === '' || v == null ? 'Not provided' : v + '%',
        status: v === '' || v == null ? 'Verify requirement' : Number(v) >= 60 ? 'Meets stated minimum' : 'Below stated minimum'
      }));
      out.push({
        label: 'Graduation aggregate ≥60% or equivalent',
        value: gradeLabel(u),
        status: validGrade(u) && String(u.gradeScale) === '100' ? Number(u.cgpa) >= 60 ? 'Meets stated minimum' : 'Below stated minimum' : 'Verify university equivalence'
      });
      out.push({
        label: 'No pending backlogs',
        value: u.backlogs === '' || u.backlogs == null ? 'Not provided' : String(u.backlogs),
        status: String(u.backlogs) === '0' ? 'Matches declaration' : 'Verify requirement'
      });
      out.push({
        label: 'Batch 2024, 2025 or 2026',
        value: u.graduationYear || 'Not provided',
        status: ['2024', '2025', '2026'].includes(String(u.graduationYear)) ? 'Matches declared batch' : 'Review requirement'
      });
    }
    if (job.id?.startsWith('infosys-')) out.push({
      label: 'Institute / placement-office participation',
      value: u.institution || 'Not provided',
      status: 'Confirm with placement office'
    });
    return out;
  }
  function analyse(user, job, resume = user.resume) {
    const r = resume || {},
      skillText = [...(user.skills || []), r.skills || ''].join(', '),
      required = groups[job.id] || (job.skillsRequired || []).map(s => [s, ...s.split(/\s*\/\s*/)]);
    const matches = required.map(([label, ...terms]) => ({
      label,
      matched: terms.some(t => has(skillText, t))
    }));
    const skillPoints = required.length ? Math.round(45 * matches.filter(x => x.matched).length / required.length) : 0;
    const cvFields = [['Name', r.fullName], ['Email', r.email], ['Summary', r.summary], ['Education', r.education], ['Skills', r.skills], ['Projects', r.projects], ['Experience or activities', r.experience]];
    const filled = cvFields.filter(([, v]) => String(v || '').trim()).length;
    const profileFields = [['Degree', user.degree], ['Branch', user.branch], ['Year of study', user.studyYear], ['Graduation year', user.graduationYear], ['Academic score', validGrade(user)]];
    const profilePoints = 4 * profileFields.filter(([, v]) => !!v).length;
    const parts = [{
        label: 'Listed skill coverage',
        points: skillPoints,
        max: 45
      }, {
        label: 'Resume sections completed',
        points: filled * 5,
        max: 35
      }, {
        label: 'Education details completed',
        points: profilePoints,
        max: 20
      }],
      score = parts.reduce((n, x) => n + x.points, 0);
    const missing = matches.filter(x => !x.matched).map(x => x.label),
      actions = [];
    if (!resume) actions.push('Build and save your resume; uploaded PDFs are not parsed by this checker.');
    if (missing.length) actions.push('Build evidence for: ' + missing.join(', ') + '.');
    const absent = cvFields.filter(([, v]) => !String(v || '').trim()).map(([k]) => k);
    if (absent.length) actions.push('Complete resume sections: ' + absent.join(', ') + '.');
    if (!validGrade(user)) actions.push('Add your academic score and its correct scale.');
    actions.push('Describe your own project contribution and measurable results. Do not add skills you cannot explain.');
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      role: job.title,
      company: job.company || job.companyName,
      score,
      parts,
      matches,
      missing,
      actions,
      academic: academicChecks(user, job),
      hasResume: !!resume,
      preparationSkills: ['tcs-nqt', 'infosys-winter', 'infosys-summer'].includes(job.id)
    };
  }
  const api = {
    presets,
    validGrade,
    gradeLabel,
    analyse,
    academicChecks
  };
  if (typeof module !== 'undefined') module.exports = api;else root.CVGuide = api;
})(typeof window === 'undefined' ? globalThis : window);

;
/* project.js */
/* Account-independent workflow rules and education-based guidance. */
(function (root) {
  'use strict';

  const uid = () => crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  const now = () => new Date().toISOString();
  const day = (offset = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
  };
  const paths = {
    'Software & web': {
      departments: ['Computer Science'],
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
      steps: ['Build a responsive portfolio with two small projects.', 'Practise JavaScript, Git, and common data structures.', 'Explain one project clearly and prepare a one-page resume.'],
      resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development'
    },
    'Data & AI': {
      departments: ['Data & AI', 'Computer Science'],
      skills: ['Python', 'SQL', 'Pandas', 'Excel'],
      steps: ['Clean and analyse a small public dataset.', 'Practise SQL joins, Python, and basic statistics.', 'Publish a notebook with clear charts and a short explanation.'],
      resource: 'https://docs.python.org/3/tutorial/'
    },
    'Business & marketing': {
      departments: ['Business & Marketing'],
      skills: ['Communication', 'Excel', 'Research', 'Marketing'],
      steps: ['Create a short market research or campaign case study.', 'Practise spreadsheets and presenting recommendations.', 'Prepare examples of teamwork, communication, and initiative.'],
      resource: 'https://www.microsoft.com/en-us/microsoft-365/excel'
    },
    'Finance': {
      departments: ['Finance'],
      skills: ['Excel', 'Accounting', 'Analysis', 'Communication'],
      steps: ['Create a simple budget or financial analysis workbook.', 'Review accounting fundamentals and spreadsheet formulas.', 'Prepare a one-page case study explaining your assumptions.'],
      resource: 'https://www.microsoft.com/en-us/microsoft-365/excel'
    },
    'Design': {
      departments: ['Design'],
      skills: ['Figma', 'Research', 'Prototyping', 'Accessibility'],
      steps: ['Choose a student problem and interview a few users.', 'Create a wireframe and an accessible interface prototype.', 'Write a short case study showing the problem and your design decisions.'],
      resource: 'https://www.figma.com/resource-library/'
    },
    'Core engineering': {
      departments: ['Mechanical & Robotics'],
      skills: ['C++', 'CAD', 'Electronics', 'Problem solving'],
      steps: ['Document a hands-on engineering or robotics project.', 'Review the tools required by your target internship.', 'Explain your design, tests, and improvements in a short portfolio.'],
      resource: 'https://docs.arduino.cc/'
    }
  };
  function defaultTrack(user) {
    return user.branch === 'Business' || /BBA|MBA/.test(user.degree || '') ? 'Business & marketing' : user.branch === 'Commerce' ? 'Finance' : user.branch === 'Design' ? 'Design' : user.branch === 'Mechanical / Electronics' ? 'Core engineering' : user.branch === 'Data Science' ? 'Data & AI' : 'Software & web';
  }
  function guide(user) {
    return paths[user.interest] || paths[defaultTrack(user)];
  }
  function match(user, job) {
    const p = guide(user),
      have = (user.skills || []).map(s => s.toLowerCase());
    const covered = (job.skillsRequired || []).filter(s => have.some(h => s.toLowerCase().split(/\s*\/\s*/).includes(h)));
    const relevant = p.departments.includes(job.department);
    const mode = user.preferredMode === 'Any' || user.preferredMode === job.mode;
    return {
      score: (relevant ? 50 : 0) + covered.length * 8 + (mode ? 10 : 0),
      relevant,
      covered,
      missing: (job.skillsRequired || []).filter(s => !covered.includes(s)),
      reason: relevant ? 'Related to your career interest' : 'Explore a different career path'
    };
  }
  function init(original) {
    const d = JSON.parse(JSON.stringify(original));
    d.version = 3;
    d.users = d.users.map(u => ({
      ...u,
      demo: true,
      saved: [],
      degree: u.role === 'student' ? 'B.Tech' : '',
      branch: 'Computer Science',
      studyYear: '3',
      graduationYear: String(new Date().getFullYear() + 1),
      interest: 'Software & web',
      preferredMode: 'Any',
      profileComplete: true
    }));
    d.users.push({
      ...d.users[0],
      id: 'u-stud-02',
      fullName: 'Riya Sharma',
      email: 'riya.sharma@campus.edu',
      studentId: 'DEMO-BBA-02',
      degree: 'BBA',
      branch: 'Business',
      department: 'Business & Marketing',
      major: 'BBA · Business',
      interest: 'Business & marketing',
      skills: ['Communication', 'Excel', 'Research'],
      gpa: 3.4,
      bio: 'Exploring business, marketing, and research internships.'
    });
    d.internships = d.internships.map((j, i) => ({
      ...j,
      deadline: day(30 + i * 7),
      duration: 10 + i * 2 + ' weeks',
      demo: true
    }));
    const extra = [['Frontend Web Development Intern', 'Computer Science', 'Software & web', ['HTML', 'CSS', 'JavaScript', 'Git'], 'Remote'], ['Data Analytics Intern', 'Data & AI', 'Data & AI', ['Python', 'SQL', 'Excel'], 'Hybrid'], ['Digital Marketing Intern', 'Business & Marketing', 'Business & marketing', ['Marketing', 'Communication', 'Research'], 'Remote'], ['Business Research Intern', 'Business & Marketing', 'Business & marketing', ['Research', 'Excel', 'Communication'], 'Hybrid'], ['Finance & Accounts Intern', 'Finance', 'Finance', ['Accounting', 'Excel', 'Analysis'], 'On-site'], ['UI/UX Design Intern', 'Design', 'Design', ['Figma', 'Research', 'Prototyping', 'Accessibility'], 'Remote'], ['Embedded Systems Intern', 'Mechanical & Robotics', 'Core engineering', ['C++', 'Electronics', 'Problem solving'], 'On-site'], ['Quality Assurance Intern', 'Computer Science', 'Software & web', ['Testing', 'JavaScript', 'Communication'], 'Hybrid']];
    extra.forEach((x, i) => d.internships.push({
      id: 'int-path-' + i,
      companyId: d.companies[i % 4].id,
      companyName: d.companies[i % 4].name,
      companyLogo: d.companies[i % 4].logo,
      title: x[0],
      department: x[1],
      interest: x[2],
      skillsRequired: x[3],
      mode: x[4],
      location: x[4] === 'Remote' ? 'Remote' : 'India',
      duration: 6 + i % 3 * 2 + ' weeks',
      stipend: '₹' + (10000 + i * 1500).toLocaleString('en-IN') + ' / month (demo)',
      description: 'Work on a guided ' + x[2].toLowerCase() + ' project, collaborate with a mentor, and build a portfolio-ready outcome.',
      eligibility: 'Students building skills in ' + x[2].toLowerCase() + '. This is a fictional placement for demonstrating the complete workflow.',
      deadline: day(35 + i * 3),
      openings: 3,
      status: 'active',
      demo: true
    }));
    d.companies = d.companies.map(c => ({
      ...c,
      demo: true,
      website: '',
      contactEmail: '',
      description: c.description.replace(/HIPAA-compliant /g, '')
    }));
    d.documents = d.documents.map(x => ({
      ...x,
      sample: true
    }));
    d.applications = d.applications.map(a => ({
      ...a,
      companyOfferStatus: 'accepted',
      startDate: day(-14),
      endDate: day(70),
      history: [{
        stage: 2,
        date: now(),
        note: 'Sample application submitted'
      }, {
        stage: 3,
        date: now(),
        note: 'Sample faculty approval'
      }, {
        stage: 4,
        date: now(),
        note: 'Sample referral recorded'
      }, {
        stage: 5,
        date: now(),
        note: 'Sample offer accepted'
      }, {
        stage: 6,
        date: now(),
        note: 'Sample internship started'
      }]
    }));
    d.milestones = d.milestones.map((m, i) => ({
      ...m,
      dueDate: day(7 + i * 14)
    }));
    return d;
  }
  function apply(d, user, job, note) {
    if (user.role !== 'student') throw Error('Only student accounts can apply.');
    if (!job || job.status !== 'active' || job.deadline < day()) throw Error('This internship is not open.');
    if (!note.trim()) throw Error('Write a short statement of interest.');
    if (d.applications.some(a => a.studentId === user.id && a.internshipId === job.id)) throw Error('You already applied for this internship.');
    const a = {
      id: uid(),
      studentId: user.id,
      studentName: user.fullName,
      studentEmail: user.email,
      studentGpa: user.gpa || 0,
      studentMajor: user.major,
      internshipId: job.id,
      companyName: job.companyName,
      companyLogo: job.companyLogo,
      roleTitle: job.title,
      appliedAt: now(),
      coverNote: note,
      facultyStatus: 'pending',
      companyOfferStatus: 'under_review',
      currentStage: 2,
      history: [{
        stage: 1,
        date: now(),
        note: 'Opportunity discovered'
      }, {
        stage: 2,
        date: now(),
        note: 'Application submitted'
      }]
    };
    d.applications.unshift(a);
    return a;
  }
  function advance(d, id, action, user, payload = {}) {
    const a = d.applications.find(x => x.id === id);
    if (!a) throw Error('Application not found.');
    const student = user.role === 'student' && a.studentId === user.id,
      staff = user.role === 'admin',
      faculty = user.role === 'faculty';
    let stage = a.currentStage,
      note = '';
    if (a.facultyStatus === 'rejected') throw Error('This application was rejected.');
    if (action === 'approve' && faculty && stage === 2) {
      stage = 3;
      a.facultyStatus = 'approved';
      a.facultyComment = payload.comment || 'Approved';
      a.facultyReviewedBy = user.fullName;
      a.facultyReviewedAt = now();
      note = 'Faculty approved application';
    } else if (action === 'reject' && faculty && stage === 2) {
      if (!payload.comment?.trim()) throw Error('Add a rejection reason.');
      a.facultyStatus = 'rejected';
      a.facultyComment = payload.comment;
      a.facultyReviewedBy = user.fullName;
      note = 'Faculty returned application';
    } else if (action === 'forward' && (staff || faculty) && stage === 3) {
      stage = 4;
      a.referredBy = user.fullName;
      a.referredAt = now();
      note = 'Company referral recorded by ' + user.fullName + ' (demo)';
    } else if (action === 'offer' && staff && stage === 4) {
      stage = 5;
      a.companyOfferStatus = 'offered';
      note = 'Offer recorded (demo)';
    } else if (action === 'accept' && student && stage === 5 && a.companyOfferStatus === 'offered') {
      a.companyOfferStatus = 'accepted';
      note = 'Student accepted offer';
    } else if (action === 'start' && student && stage === 5 && a.companyOfferStatus === 'accepted') {
      stage = 6;
      a.startDate = day();
      a.endDate = day(70);
      if (!d.milestones.some(m => m.applicationId === id)) [2, 6, 10].forEach((w, i) => d.milestones.push({
        id: uid(),
        applicationId: id,
        weekNumber: w,
        title: ['Onboarding & learning goals', 'Midpoint progress & feedback', 'Final deliverable & reflection'][i],
        dueDate: day(w * 7),
        status: 'upcoming',
        submissionNotes: '',
        facultyFeedback: ''
      }));
      note = 'Internship started';
    } else if (action === 'report' && student && stage === 7) {
      if ((payload.text || '').trim().length < 30) throw Error('Write at least 30 characters for your report.');
      a.finalReport = payload.text.trim();
      a.reportSubmittedAt = now();
      stage = 8;
      note = 'Final report submitted';
    } else if (action === 'evaluate' && faculty && stage === 8) {
      stage = 9;
      note = 'Faculty evaluation recorded';
    } else if (action === 'complete' && faculty && stage === 9) {
      stage = 10;
      note = 'Completion certificate issued';
    } else throw Error('Complete the earlier steps using the correct account first.');
    a.currentStage = stage;
    a.history = [...(a.history || []), {
      stage,
      date: now(),
      note
    }];
    return a;
  }
  function verifyMilestone(d, id, user, feedback) {
    if (user.role !== 'faculty') throw Error('Faculty review is required.');
    const m = d.milestones.find(m => m.id === id);
    if (!m || m.status !== 'submitted') throw Error('The student must submit this deliverable first.');
    m.status = 'verified';
    m.facultyFeedback = feedback || 'Reviewed and verified.';
    const a = d.applications.find(a => a.id === m.applicationId);
    if (a && a.currentStage === 6 && d.milestones.filter(m => m.applicationId === a.id).every(m => m.status === 'verified')) {
      a.currentStage = 7;
      a.history.push({
        stage: 7,
        date: now(),
        note: 'All milestones verified'
      });
    }
    return a;
  }
  function resumeTemplate(u) {
    const demo = !!u.demo;
    return {
      fullName: u.fullName,
      email: u.email,
      phone: '',
      location: '',
      links: '',
      summary: demo ? 'Motivated ' + (u.degree || 'undergraduate') + ' student seeking practical experience in ' + (u.interest || u.branch || 'my field') + '. Interested in teamwork, problem solving, and learning through projects.' : u.bio || '',
      education: [u.degree + ' · ' + u.branch, 'Graduation: ' + u.graduationYear, 'Year of study: ' + u.studyYear, ...(u.cgpa !== undefined && u.cgpa !== '' ? ['Academic score: ' + u.cgpa + ' / ' + (u.gradeScale || 10)] : [])].join('\n'),
      skills: (u.skills || []).join(', '),
      projects: demo ? guide(u).departments.includes('Business & Marketing') ? 'Market research study — sample project\nAnalysed survey responses in Excel and presented recommendations in a group presentation.' : 'Student opportunity portal — sample project\nBuilt responsive pages with HTML, CSS, and JavaScript. Added search, form validation, and application status tracking.\n\nStudy planner — sample project\nCreated a small task organiser with saved deadlines and progress indicators.' : '',
      experience: demo ? 'Academic group project — sample experience\nCollaborated with classmates, documented progress, and presented the final outcome.' : '',
      achievements: demo ? 'Completed a self-directed introductory course in my chosen field (sample).' : '',
      updatedAt: demo ? now() : null
    };
  }
  function upgrade(d) {
    d.users.forEach(u => {
      if (u.cgpa === undefined) {
        u.cgpa = u.gpa > 0 ? String(u.gpa) : '';
        u.gradeScale = u.gpa > 0 ? '4' : '10';
      }
      if (u.demo && u.role === 'student' && !u.resume) u.resume = resumeTemplate(u);
    });
    return d;
  }
  function createDemo(d, form) {
    const id = uid(),
      u = {
        id,
        fullName: form.fullName || 'Demo Student',
        email: 'demo-' + id.slice(0, 8) + '@campus.example',
        role: 'student',
        demo: true,
        degree: form.degree,
        branch: form.branch,
        studyYear: form.studyYear,
        graduationYear: form.graduationYear,
        interest: form.interest,
        preferredMode: form.preferredMode,
        skills: (form.skillsText || '').split(',').map(s => s.trim()).filter(Boolean),
        major: form.degree + ' · ' + form.branch,
        department: guide(form).departments[0],
        studentId: 'DEMO-' + id.slice(0, 6).toUpperCase(),
        cgpa: form.cgpa ?? '8.2',
        gradeScale: form.gradeScale || '10',
        institution: form.institution || '',
        tenthPercent: form.tenthPercent,
        twelfthPercent: form.twelfthPercent,
        backlogs: form.backlogs,
        preferredRole: form.preferredRole,
        gpa: 0,
        saved: [],
        bio: 'Practice student profile',
        avatar: 'avatar.svg'
      };
    u.resume = resumeTemplate(u);
    d.users.push(u);
    return u;
  }
  const api = {
    resumeTemplate,
    upgrade,
    createDemo,
    uid,
    now,
    day,
    paths,
    guide,
    match,
    init,
    apply,
    advance,
    verifyMilestone
  };
  if (typeof module !== 'undefined') module.exports = api;else root.Project = api;
})(typeof window === 'undefined' ? globalThis : window);
