import venuraCert from '../assets/certificates/image1.png';
import appVishwaCert from '../assets/certificates/image2.jpeg';
import algoQueenCert from '../assets/certificates/image3.png';
import tkietWinnerCert from '../assets/certificates/image4.png';
import leetcodeBadge from '../assets/certificates/image5.png';

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Amruta Kore',
    initials: 'AK',
    tagline: 'Computer Science & Business Systems Undergraduate',
    roles: [
      'Full-Stack Developer',
      'Android App Developer',
      'Machine Learning Intern',
      'ICPC AlgoQueen AIR 594',
    ],
    bio: 'Computer Science and Business Systems undergraduate (2028) with Android and ML internships and socially impactful full-stack projects. Passionate about engineering resilient systems—from surplus food redistribution platforms to real-time women safety applications and data-driven ML pipelines.',
    location: 'Warananagar / Karad, Maharashtra, India',
    email: 'amrutakore2006@gmail.com',
    phone: '+91 9699359489',
    github: 'https://github.com/amruta-kore',
    linkedin: 'https://www.linkedin.com/in/amrutakore/',
    leetcode: 'https://leetcode.com/u/algo_buddy/',
    hackerrank: 'https://www.hackerrank.com/profile/amrutakore2006',
    availability: 'Open to Internships · Data Analysis · Full-Stack · ML',
    eventBadge: 'Portfolio Fest 2K26 · GDGoC TKIET',
  },

  internshipTracks: [
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      accent: 'teal',
      headline: 'Turning raw datasets into clear visual insights',
      summary:
        'Experienced in data cleaning, exploratory data analysis (EDA), statistical profiling, and multi-pollutant trend visualization.',
      tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL'],
      proof: 'Air Quality Analysis · Venura Tech ML Internship',
      targetPage: 'projects',
    },
    {
      id: 'full-stack',
      title: 'Full-Stack Development',
      accent: 'indigo',
      headline: 'Building secure, role-based web applications end-to-end',
      summary:
        'Designing responsive React UIs paired with FastAPI/Prisma backends, relational schemas, JWT authentication, and clean state lifecycles.',
      tools: ['React', 'FastAPI', 'Prisma', 'MySQL', 'PostgreSQL', 'JavaScript'],
      proof: 'AnnaSetu (TKIET 2026 Winner) · Food Redistribution Platform',
      targetPage: 'projects',
    },
    {
      id: 'machine-learning',
      title: 'Machine Learning',
      accent: 'coral',
      headline: 'Engineering end-to-end predictive ML workflows',
      summary:
        'Hands-on with preprocessing, feature engineering, model training, and evaluation on real-world datasets using Python and Scikit-learn.',
      tools: ['Python', 'Scikit-learn', 'Feature Engineering', 'EDA', 'Jupyter'],
      proof: 'Venura Tech ML Intern · AI LINK Scholarship',
      targetPage: 'experience',
    },
  ],

  metrics: [
    {
      value: '1st',
      label: 'TKIET Project Comp 2026',
      detail: 'Winner for AnnaSetu Food Platform',
    },
    {
      value: 'AIR 594',
      label: "ICPC AlgoQueen'26",
      detail: 'All India Competitive Coding Rank',
    },
    {
      value: '150+',
      label: 'LeetCode & Mentorship',
      detail: 'Problems Solved · Students Mentored',
    },
    {
      value: '5★',
      label: 'HackerRank Rating',
      detail: '5+ National Hackathons',
    },
  ],

  education: [
    {
      degree: 'B.Tech in Computer Science and Business Systems',
      institution: 'Tatyasaheb Kore Institute of Engineering and Technology (TKIET), Warananagar',
      period: '2025 – 2028',
      score: 'CGPA: 7.76',
      highlights: [
        'Winner, Project Competition at TKIET 2026 (AnnaSetu)',
        'Technical Mentor at CodeByte Committee (150+ students)',
        'Active participant in national hackathons & ICPC AlgoQueen',
      ],
    },
    {
      degree: 'Post-Secondary Technical Qualification',
      institution: 'Government Polytechnic Karad',
      period: 'Completed 2025',
      score: 'Percentage: 81.26%',
      highlights: [
        'Sub Coordinator for Insepto 2k25, a state-level technical event',
        'Strong foundation in programming, DBMS, networking & OS',
      ],
    },
  ],

  experiences: [
    {
      id: 'app-vishwa',
      role: 'Android Development Intern',
      company: 'App Vishwa',
      type: 'Mobile Engineering',
      summary:
        'Built and shipped core safety workflows for a women safety Android application in Android Studio, combining native UI design with real-time emergency services.',
      bullets: [
        'Designed Android UI screens in Android Studio and integrated them with backend services.',
        'Developed a women safety Android app featuring one-tap SOS alerts that notify emergency contacts and trigger automatic calls, with live location sharing for trusted contacts.',
        'Added safety training and a women empowerment section with real-world examples and a connection platform.',
        'Maintained source code and contributed to collaborative development.',
      ],
      stack: ['Android Studio', 'Java', 'UI/UX', 'Location Services', 'REST Integration'],
      certificate: {
        title: 'Appvishwa Software Solutions — Experience Certificate',
        subtitle: 'Six-Week Android Application Development Workshop (Ref: inter/07/2024/53)',
        image: appVishwaCert,
        buttonLabel: 'View Certificate',
      },
    },
    {
      id: 'venura-tech',
      role: 'ML Intern',
      company: 'Venura Tech',
      type: 'Machine Learning & Data',
      summary:
        'Executed the end-to-end machine learning lifecycle on real-world datasets—transforming raw data into validated predictive models.',
      bullets: [
        'Performed data preprocessing, exploratory data analysis (EDA), feature engineering, and ML model development using Python and Scikit-learn on real-world datasets.',
        'Applied the end-to-end ML workflow, from data preparation to model development.',
      ],
      stack: ['Python', 'Scikit-learn', 'Pandas', 'EDA', 'Feature Engineering'],
      certificate: {
        title: 'Venura Tech — AI & Machine Learning with Python',
        subtitle: 'Certificate ID: VEN/PC/AI/26/1239 · 01 May 2026 to 30 June 2026',
        image: venuraCert,
        buttonLabel: 'View Certificate',
      },
    },
  ],

  projects: [
    {
      id: 'annasetu',
      title: 'AnnaSetu — Surplus Food Redistribution Platform',
      category: 'Full-Stack',
      badge: 'Winner · TKIET Project Competition 2026',
      period: '2026',
      tagline:
        'Full-stack surplus food rescue ecosystem connecting restaurants, verified NGOs, volunteer couriers, and admins.',
      description:
        'Engineered a socially impactful food-waste reduction platform featuring isolated role-based dashboards, an 11-state donation lifecycle, and privacy-first logistics.',
      stack: ['React', 'Tailwind CSS', 'Bootstrap CSS', 'Prisma', 'MySQL', 'JWT'],
      repoUrl: 'https://github.com/amruta-kore/food-share',
      // Paste your deployed AnnaSetu Vercel URL here when ready (e.g. 'https://annasetu.vercel.app')
      liveUrl: '',
      certificate: {
        title: 'TKIET Warana PBL Award — Certificate of Winner',
        subtitle: '1st Prize for AnnaSetu: Surplus Food Redistribution System (3 Nov 2026)',
        image: tkietWinnerCert,
        buttonLabel: 'Winner Certificate',
      },
      highlights: [
        'Developed isolated role-based dashboards for restaurants/caterers, verified NGOs, volunteer couriers, and admins.',
        'Implemented JWT authentication, admin document verification, and an 11-state donation lifecycle with Dual-OTP handover.',
        'Built FSSAI-aligned expiry timers and privacy-masked NGO GPS locations unlocked only after courier assignment.',
        'Added email alerts, bilingual English & Marathi UI, and a community feedback and environmental impact portal.',
      ],
      architecture: {
        roles: [
          { name: 'Restaurants & Caterers', detail: 'Post surplus batches with FSSAI expiry timers & pickup windows' },
          { name: 'Verified NGOs', detail: 'Claim food lots with privacy-masked GPS until courier dispatch' },
          { name: 'Volunteer Couriers', detail: 'Accept pickups, navigate unlocked routes & verify Dual-OTP' },
          { name: 'Platform Admins', detail: 'Verify NGO documents, audit lifecycle states & track impact' },
        ],
        lifecycleStates: [
          'Listed',
          'FSSAI Timer Active',
          'NGO Requested',
          'Approved',
          'Courier Assigned',
          'GPS Unlocked',
          'Pickup OTP Verified',
          'In Transit',
          'Delivery OTP Verified',
          'Completed',
          'Impact Logged',
        ],
      },
    },
    {
      id: 'women-safety-app',
      title: 'Women Safety & Empowerment Android App',
      category: 'Android',
      badge: 'Internship Ship · App Vishwa',
      period: 'Internship',
      tagline:
        'One-tap SOS Android application with automatic calling, live trusted-contact GPS sharing, and empowerment resources.',
      description:
        'Designed and implemented in Android Studio to provide instant crisis response alongside proactive safety training and community connection.',
      stack: ['Android Studio', 'Java', 'XML UI', 'Live GPS', 'Telephony / SOS'],
      repoUrl: 'https://github.com/amruta-kore',
      highlights: [
        'One-tap SOS trigger that notifies emergency contacts and initiates automatic emergency calls.',
        'Real-time live location sharing scoped to trusted contacts.',
        'Built-in safety training modules and a women empowerment hub with real-world examples and networking.',
      ],
      architecture: {
        roles: [
          { name: 'One-Tap SOS Trigger', detail: 'Instant distress alert dispatch + automated emergency dialing' },
          { name: 'Live Location Stream', detail: 'Real-time coordinate updates for trusted emergency contacts' },
          { name: 'Safety Training Hub', detail: 'Actionable preparedness guides and real-world case examples' },
          { name: 'Empowerment Network', detail: 'Supportive community connection platform inside the app' },
        ],
      },
    },
    {
      id: 'air-quality-analysis',
      title: 'Air Quality Analysis & Pollution Trend EDA',
      category: 'Data & ML',
      badge: 'Data Science · Apr – May 2026',
      period: 'Apr 2026 – May 2026',
      tagline:
        'End-to-end exploratory data analysis and statistical visualization of environmental air quality datasets.',
      description:
        'Cleaned, processed, and visualized multi-pollutant air quality records using Python scientific libraries to uncover temporal pollution trends and anomalies.',
      stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook'],
      repoUrl: 'https://github.com/amruta-kore/Air-Quality-Analysis',
      highlights: [
        'Analyzed and visualized air quality data using Python to identify pollution trends and patterns.',
        'Performed data cleaning, EDA, and graphical analysis using Pandas, Matplotlib, and Seaborn.',
      ],
      hasChartPreview: true,
    },
  ],

  skills: [
    {
      category: 'Languages',
      items: [
        { name: 'Python', level: 'ML, Data & Scripting' },
        { name: 'Java', level: 'Android & DSA' },
        { name: 'JavaScript', level: 'ES6+ & Web Apps' },
        { name: 'SQL', level: 'Relational Queries' },
        { name: 'C / C++', level: 'Competitive Coding' },
        { name: 'HTML5', level: 'Semantic Markup' },
        { name: 'CSS3', level: 'Responsive Systems' },
      ],
    },
    {
      category: 'Web & Tools',
      items: [
        { name: 'React', level: 'Component UIs' },
        { name: 'FastAPI', level: 'Python REST APIs' },
        { name: 'Pydantic', level: 'Schema Validation' },
        { name: 'Bootstrap CSS', level: 'UI Framework' },
        { name: 'Tailwind CSS', level: 'Utility Styling' },
        { name: 'Prisma & MySQL', level: 'ORM & Database' },
        { name: 'Android Studio', level: 'Mobile IDE' },
        { name: 'Git & GitHub', level: 'Version Control' },
        { name: 'Jupyter Notebook', level: 'EDA & Modeling' },
        { name: 'Visual Studio', level: 'IDE' },
      ],
    },
    {
      category: 'Data & AI',
      items: [
        { name: 'Machine Learning', level: 'Scikit-learn Pipelines' },
        { name: 'Statistical Analysis', level: 'EDA & Insights' },
        { name: 'PostgreSQL', level: 'Data Storage' },
        { name: 'Pandas & NumPy', level: 'Data Wrangling' },
        { name: 'Matplotlib & Seaborn', level: 'Data Visualization' },
      ],
    },
    {
      category: 'Core CS',
      items: [
        { name: 'Data Structures & Algorithms', level: '150+ LeetCode' },
        { name: 'Object-Oriented Programming', level: 'System Design' },
        { name: 'DBMS', level: 'Schema & Indexing' },
        { name: 'Computer Networks', level: 'Protocols & HTTP' },
        { name: 'Operating Systems', level: 'Processes & Memory' },
      ],
    },
  ],

  achievements: [
    {
      title: 'Winner — Project Competition at TKIET 2026',
      detail: 'Awarded 1st place for AnnaSetu, a surplus food redistribution platform.',
      tag: '1st Place',
      icon: 'trophy',
      certificate: {
        title: 'TKIET Warana PBL Award — Certificate of Winner',
        subtitle: 'First Prize · AnnaSetu: Surplus Food Redistribution System',
        image: tkietWinnerCert,
        buttonLabel: 'View Certificate',
      },
    },
    {
      title: "ICPC AlgoQueen'26 — All India Rank 594",
      detail: 'Ranked among top competitive programming participants nationwide.',
      tag: 'AIR 594',
      icon: 'award',
      certificate: {
        title: 'ICPC Algo Queen 2026 — Certificate of Appreciation',
        subtitle: 'Rank 594 (College Category) · Hosted by Amrita Vishwa Vidyapeetham',
        image: algoQueenCert,
        buttonLabel: 'View Certificate',
      },
    },
    {
      title: 'HackerRank 5★ & 150+ LeetCode Solved',
      detail: 'Consistent problem solving across algorithms, data structures, and SQL — 50 Days Badge 2026.',
      tag: 'DSA',
      icon: 'code',
      certificate: {
        title: 'LeetCode 50 Days Badge 2026',
        subtitle: 'Solving Problems 50+ Days in 2026 · Profile: @algo_buddy',
        image: leetcodeBadge,
        buttonLabel: 'View 50-Day Badge',
      },
      links: [
        { label: 'LeetCode', url: 'https://leetcode.com/u/algo_buddy/' },
        { label: 'HackerRank', url: 'https://www.hackerrank.com/profile/amrutakore2006' },
      ],
    },
    {
      title: 'Python & AI/ML Training — Venura Tech',
      detail: 'Completed the intensive Python & AI/ML Training Program issued by Venura Tech.',
      tag: 'Certified',
      icon: 'check',
      certificate: {
        title: 'Venura Tech — AI & Machine Learning with Python',
        subtitle: 'Certificate ID: VEN/PC/AI/26/1239 · 24 July 2026',
        image: venuraCert,
        buttonLabel: 'View Certificate',
      },
    },
    {
      title: '5+ National Hackathons',
      detail: 'Built and pitched rapid full-stack and AI prototypes under 24–36 hour sprints.',
      tag: 'Hackathons',
      icon: 'zap',
    },
    {
      title: 'AI LINK Scholarship Recipient',
      detail: 'Completed a no-code AI program at AI LINK AI startup; earned scholarship via OA & interview.',
      tag: 'Scholarship',
      icon: 'sparkles',
    },
  ],

  leadership: [
    {
      role: 'Technical Mentor',
      org: 'CodeByte Committee',
      impact: '150+ Students Mentored',
      description:
        'Guided fellow undergraduates in programming fundamentals, problem-solving strategies, and project development.',
    },
    {
      role: 'Sub Coordinator',
      org: 'Insepto 2k25 · Government Polytechnic Karad',
      impact: 'State-Level Technical Event',
      description:
        'Coordinated event logistics, participant operations, and technical tracks for a state-level engineering fest.',
    },
  ],
};
