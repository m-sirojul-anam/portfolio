/* ==========================================================================
   M Sirojul Anam — Portfolio
   - Bilingual copy (Indonesian / English) with automatic language detection
   - Interactive SVG jigsaw hero photo (clipPath pieces, drift + snap)
   - Mobile menu, scroll reveal, sticky header shadow, scroll spy
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Translations — single source of truth for all visible text.
     Both languages share the exact same keys.
     ------------------------------------------------------------------------ */

  const translations = {
    en: {
      "meta.title": "M Sirojul Anam — Fullstack Engineer",
      "meta.description":
        "Portfolio of M Sirojul Anam, Fullstack Engineer with 4+ years of experience building web apps, REST APIs, and integrations with NestJS, VueJS, Laravel, and PostgreSQL.",

      "a11y.skip": "Skip to content",
      "a11y.langGroup": "Language",
      "a11y.langId": "Switch to Indonesian",
      "a11y.langEn": "Switch to English",
      "a11y.nav": "Main navigation",
      "a11y.home": "M Sirojul Anam — back to top",
      "a11y.openMenu": "Open menu",
      "a11y.closeMenu": "Close menu",
      "a11y.downloadCv": "Download M Sirojul Anam's CV (PDF)",
      "a11y.themeToDark": "Switch to dark mode",
      "a11y.themeToLight": "Switch to light mode",
      "cta.downloadCv": "Download CV",

      "nav.role": "Fullstack Engineer",
      "nav.help": "How I Help",
      "nav.services": "Services",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.process": "Process",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.cta": "Let's Talk",

      "hero.badge": "Fullstack Engineer · 4+ years of experience",
      "hero.title1": "I fit the pieces of",
      "hero.title2": "your product together.",
      "hero.lead":
        "Hi, I'm Sirojul Anam — a Fullstack Engineer with 4+ years of experience turning requirements into working web features. I build REST APIs, integrate third-party services, and collaborate closely with frontend and mobile teams.",
      "hero.ctaTalk": "Let's Talk",
      "hero.ctaWork": "View My Work",
      "hero.stat1Label": "Years of experience",
      "hero.stat2Label": "Fewer recurring production issues",
      "hero.stat3Label": "Production bugs fixed",
      "hero.photoAlt": "Portrait of M Sirojul Anam, Fullstack Engineer",
      "hero.puzzleAria":
        "Puzzle portrait of M Sirojul Anam. Activate to snap the loose pieces into place.",
      "hero.puzzleAriaDone": "Puzzle complete — portrait of M Sirojul Anam.",
      "hero.puzzleHint":
        "Hover or tap the puzzle to snap the pieces into place",
      "hero.puzzleDone": "Pieces snapped — everything fits.",

      "help.eyebrow": "Who I work with",
      "help.title1": "Different pieces,",
      "help.title2": "one working product.",
      "help.sub":
        "Whether you bring requirements, business goals, or everyday user needs, here's how I can help.",
      "help.card1.title": "Product Owners",
      "help.card1.tag": "From requirements to working features",
      "help.card1.body":
        "You have requirements and a roadmap. I turn them into working features, clarify edge cases early, and keep API contracts aligned with your frontend and mobile teams.",
      "help.card1.point":
        "Clear requirements clarification, API design, and end-to-end delivery",
      "help.card2.title": "Business Owners",
      "help.card2.tag": "Reliable software, clear way to start",
      "help.card2.body":
        "You want software that stays reliable as your business grows. I focus on maintainable delivery, systematic bug triage, and a clear starting point for every new feature.",
      "help.card2.point":
        "Fewer recurring production issues and steadier releases",
      "help.card3.title": "End-User Clients",
      "help.card3.tag": "Simple to use, easy to reach",
      "help.card3.body":
        "You want an app that simply works. I care about user-friendly interfaces, secure access, and clear communication — and I'm easy to contact when you have questions.",
      "help.card3.point":
        "Jargon-free communication and straightforward contact",

      "services.eyebrow": "Services",
      "services.title1": "What I build,",
      "services.title2": "piece by piece.",
      "services.sub":
        "Practical development services based on the stack I work with every day.",
      "services.card1.title": "Backend & REST API Development",
      "services.card1.body":
        "Designing and building REST APIs with NestJS, ExpressJS, Node.js, or Laravel — with clean data models and contracts your frontend and mobile teams can rely on.",
      "services.card2.title": "Frontend Development",
      "services.card2.body":
        "Building responsive web interfaces that connect smoothly to your APIs using Vue 3, Angular, TypeScript, and Laravel Blade templates.",
      "services.card3.title": "Database & Data Modeling",
      "services.card3.body":
        "Working with PostgreSQL and MySQL — from queries and schemas to keeping API contracts and data models in sync across web and mobile platforms.",
      "services.card4.title": "Third-Party & Notification Integrations",
      "services.card4.body":
        "Connecting your product to the services it needs — including email and WhatsApp notification channels via Express.js.",
      "services.card5.title": "Deployment & Maintenance",
      "services.card5.body":
        "Deploying and maintaining apps on cloud and Linux servers — uptime, backups, and access control — while expanding my skills with Docker.",
      "services.card6.title": "Bug Triage & Stabilization",
      "services.card6.body":
        "Finding and fixing cross-stack issues across API, database, and frontend layers, with systematic bug triage and regression testing before releases.",

      "experience.eyebrow": "Experience",
      "experience.title1": "4+ years of building,",
      "experience.title2": "piece by piece.",
      "experience.sub":
        "From maintaining existing applications to owning end-to-end feature delivery.",
      "experience.freelance": "Freelance",
      "exp1.role": "Fullstack Developer (Laravel, VueJS)",
      "exp1.company": "PT. Sosial Bisnis Indonesia",
      "exp1.date": "May 2026 – Present",
      "exp1.b1":
        "Building an ERP traceability system used across 4 operational sites, developing backend APIs in Laravel integrated with a VueJS frontend and a Kotlin mobile app.",
      "exp1.b2":
        "Own feature delivery end-to-end: requirements clarification, API design, implementation, and bug triage.",
      "exp1.b3":
        "Collaborate with mobile and frontend teams to keep API contracts and data models in sync across platforms.",
      "exp2.role": "Fullstack Engineer (NestJS, VueJS)",
      "exp2.company": "Skandasoft Solutions – PT. Jati Piranti Solusindo",
      "exp2.date": "May 2025 – May 2026",
      "exp2.b1":
        "Developed the Human Capital Management System (HCMS) for PT. Pegadaian, including the employee exit-management module, using NestJS and PostgreSQL.",
      "exp2.b2":
        "Reduced recurring production issues by 70% through systematic bug triage and regression testing before releases.",
      "exp2.b3":
        "Partnered with the VueJS frontend team to define and stabilize API contracts across 10+ modules.",
      "exp3.role": "Fullstack Developer (Laravel, NodeJS)",
      "exp3.company": "Talenta School",
      "exp3.date": "Aug 2024 – May 2025",
      "exp3.b1":
        "Designed and built SIMBoard, a school management and notification platform serving admins, teachers, and parents.",
      "exp3.b2":
        "Integrated email and WhatsApp (via Express.js) notification channels, cutting manual communication effort for school staff.",
      "exp3.b3":
        "Deployed and maintained the system on a cloud server, handling uptime, backups, and access control.",
      "exp4.role": "Software Engineer (NestJS, Angular)",
      "exp4.company": "PT. Enigma Cipta Humanika",
      "exp4.date": "Jul 2022 – Mar 2025",
      "exp4.b1":
        "Maintained and extended web applications built with NestJS and Angular, fixing 20+ production bugs over the role's duration.",
      "exp4.b2":
        "Diagnosed and resolved cross-stack technical issues spanning API, database, and frontend layers.",
      "exp4.b3":
        "Worked closely with frontend and backend teams to integrate new features without disrupting existing workflows.",

      "projects.eyebrow": "Projects",
      "projects.title1": "Real problems,",
      "projects.title2": "working solutions.",
      "projects.sub":
        "A closer look at four projects from my CV — the problem, my role, the solution, and the result.",
      "projects.problem": "Problem",
      "projects.role": "My Role",
      "projects.solution": "Solution",
      "projects.result": "Result",
      "projects.p1.type": "Team Project",
      "projects.p1.title": "Backoffice Portal Enigma Camp",
      "projects.p1.problem":
        "The registration process for prospective candidates needed to be improved.",
      "projects.p1.role":
        "Backend contributor in a team: worked on backend APIs with NestJS and MySQL, collaborated with the Angular frontend team, and joined code reviews, bug fixing, and feature testing.",
      "projects.p1.solution":
        "Backend APIs built with NestJS and MySQL to improve the EnigmaCamp Portal registration process, connected to an Angular frontend.",
      "projects.p1.result":
        "Code reviewed, bugs fixed, and features tested for production release.",
      "projects.p2.type": "Freelance Project",
      "projects.p2.title": "SIMBoard Management System",
      "projects.p2.problem":
        "School admins, teachers, and parents needed a connected management and notification system that reduced manual communication effort.",
      "projects.p2.role":
        "Freelance fullstack developer: designed and built the web app with Laravel (Blade) and MySQL, integrated notification channels, and handled deployment and maintenance.",
      "projects.p2.solution":
        "A school management and notification system with role-based notification delivery, user management, notification logs, Laravel's built-in authentication, and WhatsApp account management via Express.js.",
      "projects.p2.result":
        "Email and WhatsApp notifications reduced manual communication effort for school staff; the system runs on a cloud server with uptime, backups, and access control managed.",
      "projects.p3.type": "Team Project",
      "projects.p3.title": "Human Capital Management System Pegadaian",
      "projects.p3.problem":
        "PT. Pegadaian's HCMS needed modules for human capital operations, including employee exit management.",
      "projects.p3.role":
        "Backend contributor in a team: developed APIs with NestJS and PostgreSQL, partnered with the VueJS frontend team, and handled bug fixing and feature testing.",
      "projects.p3.solution":
        "HCMS modules including employee exit management, backed by NestJS and PostgreSQL APIs, with API contracts defined and stabilized across 10+ modules.",
      "projects.p3.result":
        "Reduced recurring production issues by 70% through systematic bug triage and regression testing before releases.",
      "projects.p4.type": "Team Project",
      "projects.p4.title": "ERP Application for Traceability System",
      "projects.p4.problem":
        "Traceability operations across 4 sites needed consistent data shared between a web frontend and a Kotlin mobile app.",
      "projects.p4.role":
        "Backend contributor in a team: built APIs with Laravel and MySQL, collaborated with the VueJS frontend and Kotlin mobile teams, and took part in bug fixing and feature testing.",
      "projects.p4.solution":
        "A Laravel and MySQL backend for an ERP traceability system, integrated with a VueJS frontend and a Kotlin mobile app, with API contracts and data models kept aligned across platforms.",
      "projects.p4.result":
        "In use across 4 operational sites, with API contracts and data models synchronized across web and mobile platforms.",

      "skills.eyebrow": "Skills & Tech Stack",
      "skills.title1": "Tools I use to",
      "skills.title2": "make things work.",
      "skills.sub":
        "The technologies behind the work — grouped so you can quickly see where I fit in your team.",
      "skills.g1.title": "Backend",
      "skills.g2.title": "Frontend",
      "skills.g3.title": "Databases",
      "skills.g4.title": "Deployment & Integrations",
      "skills.g4.item1": "Linux deployment",
      "skills.g4.item2": "Third-party integrations",
      "skills.g4.item3": "Email & WhatsApp notifications",
      "skills.g5.title": "Currently Learning",
      "skills.g5.item1": "Golang — API services",
      "skills.g5.item2": "Flutter — mobile apps",
      "skills.g5.item3": "Docker",
      "skills.langs.title": "Languages",
      "skills.langs.idName": "Indonesian",
      "skills.langs.idLevel": "Fluent",
      "skills.langs.enName": "English",
      "skills.langs.enLevel": "Professional Working Proficiency",
      "skills.bootcamp":
        "Also trained in Java Spring Boot (back end) and React JS (front end) through the EnigmaCamp IT Bootcamp.",

      "process.eyebrow": "How We Work Together",
      "process.title1": "A clear process,",
      "process.title2": "from start to finish.",
      "process.sub":
        "Four connected steps that keep you informed and in control at every stage.",
      "process.s1.step": "Step 01",
      "process.s1.title": "Discover",
      "process.s1.body":
        "We start with your requirements. I clarify the problem, users, constraints, and scope so we build the right thing before writing code.",
      "process.s2.step": "Step 02",
      "process.s2.title": "Design",
      "process.s2.body":
        "I map out data models, API contracts, and user flows with your frontend and mobile teams, so everyone builds against the same blueprint.",
      "process.s3.step": "Step 03",
      "process.s3.title": "Build",
      "process.s3.body":
        "I implement features end-to-end with maintainable code — backend, frontend, and integrations such as email or WhatsApp notifications.",
      "process.s4.step": "Step 04",
      "process.s4.title": "Deliver",
      "process.s4.body":
        "We test, review, and release together. After launch, I stay on for bug triage, regression testing, and improvements.",

      "faq.eyebrow": "FAQ",
      "faq.title1": "Common questions,",
      "faq.title2": "clear answers.",
      "faq.sub":
        "Quick answers about services, tech stack, process, and how to get in touch.",
      "faq.q1": "What services do you offer?",
      "faq.a1":
        "Backend and REST API development, frontend development, database and data modeling, third-party and notification integrations, deployment and maintenance, and bug triage and stabilization.",
      "faq.q2": "What technologies do you work with?",
      "faq.a2":
        "NestJS, ExpressJS, Node.js, Laravel, Vue 3, Angular, TypeScript, PostgreSQL, MySQL, and Linux. I am currently learning Golang, Flutter, and Docker.",
      "faq.q3": "How do we start working together?",
      "faq.a3":
        "Email ojulanam@gmail.com or connect on LinkedIn. We start by clarifying your requirements, then design the data models and API contracts, build the features, and deliver together.",
      "faq.q4": "Where are you based and how can I contact you?",
      "faq.a4":
        "I am based in Cirebon, West Java, Indonesia. You can reach me by email at ojulanam@gmail.com or on LinkedIn at linkedin.com/in/m-sirojul-anam.",

      "contact.eyebrow": "Contact",
      "contact.title1": "Let's build something",
      "contact.title2": "that fits.",
      "contact.sub":
        "Have a product idea, a feature backlog, or a problem that needs untangling? Tell me what you're working on and let's see how I can help.",
      "contact.emailCta": "Send an Email",
      "contact.linkedinCta": "Connect on LinkedIn",
      "contact.emailLabel": "Email",
      "contact.phoneLabel": "Phone",
      "contact.linkedinLabel": "LinkedIn",
      "contact.locationLabel": "Location",
      "contact.locationValue": "Cirebon, West Java, Indonesia",
      "contact.emailAria": "Send an email to M Sirojul Anam",
      "contact.phoneAria": "Call M Sirojul Anam at +62 838-2451-5757",
      "contact.linkedinAria":
        "View M Sirojul Anam's LinkedIn profile (opens in a new tab)",

      "footer.tagline":
        "Fullstack Engineer — fitting the pieces of your product together.",
      "footer.backTop": "Back to top",
      "footer.rights": "All rights reserved.",
    },

    id: {
      "meta.title": "M Sirojul Anam — Fullstack Engineer",
      "meta.description":
        "Portofolio M Sirojul Anam, Fullstack Engineer dengan pengalaman 4+ tahun membangun aplikasi web, REST API, dan integrasi dengan NestJS, VueJS, Laravel, dan PostgreSQL.",

      "a11y.skip": "Langsung ke konten",
      "a11y.langGroup": "Bahasa",
      "a11y.langId": "Ganti ke Bahasa Indonesia",
      "a11y.langEn": "Ganti ke bahasa Inggris",
      "a11y.nav": "Navigasi utama",
      "a11y.home": "M Sirojul Anam — kembali ke atas",
      "a11y.openMenu": "Buka menu",
      "a11y.closeMenu": "Tutup menu",
      "a11y.downloadCv": "Unduh CV M Sirojul Anam (PDF)",
      "a11y.themeToDark": "Ganti ke mode gelap",
      "a11y.themeToLight": "Ganti ke mode terang",
      "cta.downloadCv": "Unduh CV",

      "nav.role": "Fullstack Engineer",
      "nav.help": "Cara Saya Membantu",
      "nav.services": "Layanan",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.skills": "Keahlian",
      "nav.process": "Proses Kerja",
      "nav.faq": "FAQ",
      "nav.contact": "Kontak",
      "nav.cta": "Mari Diskusi",

      "hero.badge": "Fullstack Engineer · 4+ tahun pengalaman",
      "hero.title1": "Saya merangkai potongan",
      "hero.title2": "produk Anda hingga utuh.",
      "hero.lead":
        "Halo, saya Sirojul Anam — Fullstack Engineer dengan pengalaman 4+ tahun mengubah kebutuhan menjadi fitur web yang berjalan. Saya membangun REST API, mengintegrasikan layanan pihak ketiga, dan berkolaborasi erat dengan tim frontend maupun mobile.",
      "hero.ctaTalk": "Mari Diskusi",
      "hero.ctaWork": "Lihat Proyek Saya",
      "hero.stat1Label": "Tahun pengalaman",
      "hero.stat2Label": "Masalah produksi berulang berkurang",
      "hero.stat3Label": "Bug produksi diselesaikan",
      "hero.photoAlt": "Foto M Sirojul Anam, Fullstack Engineer",
      "hero.puzzleAria":
        "Foto puzzle M Sirojul Anam. Tekan untuk menyatukan potongan yang terlepas.",
      "hero.puzzleAriaDone": "Puzzle selesai — foto M Sirojul Anam.",
      "hero.puzzleHint":
        "Arahkan kursor atau ketuk puzzle untuk menyatukan potongan",
      "hero.puzzleDone": "Semua potongan sudah terpasang dengan pas.",

      "help.eyebrow": "Untuk Siapa Saya Bekerja",
      "help.title1": "Kebutuhan berbeda,",
      "help.title2": "satu produk yang bekerja.",
      "help.sub":
        "Baik Anda membawa kebutuhan produk, tujuan bisnis, atau kebutuhan pengguna sehari-hari, ini cara saya bisa membantu.",
      "help.card1.title": "Pemilik Produk",
      "help.card1.tag": "Dari kebutuhan menjadi fitur yang berjalan",
      "help.card1.body":
        "Anda punya kebutuhan dan roadmap. Saya mengubahnya menjadi fitur yang berjalan, mengklarifikasi detail teknis sejak awal, dan menjaga kontrak API tetap selaras dengan tim frontend maupun mobile Anda.",
      "help.card1.point":
        "Klarifikasi kebutuhan yang jelas, desain API, dan pengiriman end-to-end",
      "help.card2.title": "Pemilik Bisnis",
      "help.card2.tag": "Perangkat lunak andal, langkah awal yang jelas",
      "help.card2.body":
        "Anda ingin perangkat lunak yang tetap andal seiring pertumbuhan bisnis. Saya fokus pada pengiriman yang mudah dipelihara, triage bug yang sistematis, dan titik awal yang jelas untuk setiap fitur baru.",
      "help.card2.point":
        "Masalah produksi berulang lebih sedikit dan rilis lebih stabil",
      "help.card3.title": "Pengguna Akhir",
      "help.card3.tag": "Mudah dipakai, mudah dihubungi",
      "help.card3.body":
        "Anda ingin aplikasi yang benar-benar mudah dipakai. Saya peduli pada antarmuka yang ramah pengguna, akses yang aman, dan komunikasi yang jelas — serta mudah dihubungi saat Anda punya pertanyaan.",
      "help.card3.point":
        "Komunikasi tanpa istilah rumit dan kontak yang langsung",

      "services.eyebrow": "Layanan",
      "services.title1": "Yang saya bangun,",
      "services.title2": "potongan demi potongan.",
      "services.sub":
        "Layanan pengembangan praktis berdasarkan teknologi yang saya gunakan sehari-hari.",
      "services.card1.title": "Pengembangan Backend & REST API",
      "services.card1.body":
        "Merancang dan membangun REST API dengan NestJS, ExpressJS, Node.js, atau Laravel — lengkap dengan model data dan kontrak API yang bisa diandalkan tim frontend dan mobile Anda.",
      "services.card2.title": "Pengembangan Frontend",
      "services.card2.body":
        "Membangun antarmuka web responsif yang terhubung mulus dengan API Anda menggunakan Vue 3, Angular, TypeScript, dan template Laravel Blade.",
      "services.card3.title": "Basis Data & Pemodelan Data",
      "services.card3.body":
        "Bekerja dengan PostgreSQL dan MySQL — mulai dari query dan skema hingga menjaga kontrak API serta model data tetap selaras di platform web dan mobile.",
      "services.card4.title": "Integrasi Pihak Ketiga & Notifikasi",
      "services.card4.body":
        "Menghubungkan produk Anda dengan layanan yang dibutuhkan — termasuk kanal notifikasi email dan WhatsApp melalui Express.js.",
      "services.card5.title": "Deployment & Pemeliharaan",
      "services.card5.body":
        "Men-deploy dan memelihara aplikasi di server cloud dan Linux — uptime, backup, dan kontrol akses — sambil terus mengembangkan kemampuan dengan Docker.",
      "services.card6.title": "Triage Bug & Stabilisasi",
      "services.card6.body":
        "Menemukan dan memperbaiki masalah lintas lapisan API, basis data, dan frontend, dengan triage bug sistematis dan uji regresi sebelum rilis.",

      "experience.eyebrow": "Pengalaman",
      "experience.title1": "4+ tahun membangun,",
      "experience.title2": "potongan demi potongan.",
      "experience.sub":
        "Dari memelihara aplikasi yang sudah berjalan hingga memegang penuh pengiriman fitur dari awal sampai akhir.",
      "experience.freelance": "Freelance",
      "exp1.role": "Fullstack Developer (Laravel, VueJS)",
      "exp1.company": "PT. Sosial Bisnis Indonesia",
      "exp1.date": "Mei 2026 – Sekarang",
      "exp1.b1":
        "Membangun sistem ERP traceability yang digunakan di 4 lokasi operasional, dengan mengembangkan API backend Laravel yang terintegrasi dengan frontend VueJS dan aplikasi mobile Kotlin.",
      "exp1.b2":
        "Memegang tanggung jawab penuh atas pengiriman fitur: klarifikasi kebutuhan, desain API, implementasi, dan triage bug.",
      "exp1.b3":
        "Berkolaborasi dengan tim mobile dan frontend agar kontrak API serta model data tetap selaras di semua platform.",
      "exp2.role": "Fullstack Engineer (NestJS, VueJS)",
      "exp2.company": "Skandasoft Solutions – PT. Jati Piranti Solusindo",
      "exp2.date": "Mei 2025 – Mei 2026",
      "exp2.b1":
        "Mengembangkan Human Capital Management System (HCMS) untuk PT. Pegadaian, termasuk modul exit-management karyawan, menggunakan NestJS dan PostgreSQL.",
      "exp2.b2":
        "Mengurangi masalah produksi berulang hingga 70% melalui triage bug sistematis dan uji regresi sebelum rilis.",
      "exp2.b3":
        "Bermitra dengan tim frontend VueJS untuk mendefinisikan dan menstabilkan kontrak API di lebih dari 10 modul.",
      "exp3.role": "Fullstack Developer (Laravel, NodeJS)",
      "exp3.company": "Talenta School",
      "exp3.date": "Agu 2024 – Mei 2025",
      "exp3.b1":
        "Merancang dan membangun SIMBoard, platform manajemen dan notifikasi sekolah untuk admin, guru, dan orang tua.",
      "exp3.b2":
        "Mengintegrasikan kanal notifikasi email dan WhatsApp (melalui Express.js), sehingga mengurangi upaya komunikasi manual staf sekolah.",
      "exp3.b3":
        "Men-deploy dan memelihara sistem di server cloud, termasuk menjaga uptime, backup, dan kontrol akses.",
      "exp4.role": "Software Engineer (NestJS, Angular)",
      "exp4.company": "PT. Enigma Cipta Humanika",
      "exp4.date": "Jul 2022 – Mar 2025",
      "exp4.b1":
        "Memelihara dan mengembangkan aplikasi web berbasis NestJS dan Angular, serta memperbaiki 20+ bug produksi selama masa kerja.",
      "exp4.b2":
        "Mendiagnosis dan menyelesaikan masalah teknis lintas stack yang mencakup lapisan API, basis data, dan frontend.",
      "exp4.b3":
        "Bekerja erat dengan tim frontend dan backend untuk mengintegrasikan fitur baru tanpa mengganggu alur kerja yang sudah berjalan.",

      "projects.eyebrow": "Proyek",
      "projects.title1": "Masalah nyata,",
      "projects.title2": "solusi yang bekerja.",
      "projects.sub":
        "Tampilan lebih dekat dari empat proyek di CV saya — masalahnya, peran saya, solusinya, dan hasilnya.",
      "projects.problem": "Masalah",
      "projects.role": "Peran Saya",
      "projects.solution": "Solusi",
      "projects.result": "Hasil",
      "projects.p1.type": "Proyek Tim",
      "projects.p1.title": "Backoffice Portal Enigma Camp",
      "projects.p1.problem":
        "Proses pendaftaran calon peserta perlu ditingkatkan.",
      "projects.p1.role":
        "Kontributor backend dalam tim: mengerjakan API backend dengan NestJS dan MySQL, berkolaborasi dengan tim frontend Angular, serta terlibat dalam code review, perbaikan bug, dan pengujian fitur.",
      "projects.p1.solution":
        "API backend dengan NestJS dan MySQL untuk meningkatkan proses pendaftaran Portal EnigmaCamp, terhubung dengan frontend Angular.",
      "projects.p1.result":
        "Kode ditinjau, bug diperbaiki, dan fitur diuji untuk rilis produksi.",
      "projects.p2.type": "Proyek Freelance",
      "projects.p2.title": "SIMBoard Management System",
      "projects.p2.problem":
        "Admin sekolah, guru, dan orang tua membutuhkan sistem manajemen dan notifikasi yang terhubung serta mengurangi upaya komunikasi manual.",
      "projects.p2.role":
        "Fullstack developer freelance: merancang dan membangun aplikasi web dengan Laravel (Blade) dan MySQL, mengintegrasikan kanal notifikasi, serta menangani deployment dan pemeliharaan.",
      "projects.p2.solution":
        "Sistem manajemen dan notifikasi sekolah dengan pengiriman notifikasi berbasis peran, manajemen pengguna, log notifikasi, autentikasi bawaan Laravel, dan manajemen akun WhatsApp melalui Express.js.",
      "projects.p2.result":
        "Notifikasi email dan WhatsApp mengurangi upaya komunikasi manual staf sekolah; sistem berjalan di server cloud dengan uptime, backup, dan kontrol akses yang terkelola.",
      "projects.p3.type": "Proyek Tim",
      "projects.p3.title": "Human Capital Management System Pegadaian",
      "projects.p3.problem":
        "HCMS PT. Pegadaian membutuhkan modul untuk operasional SDM, termasuk exit-management karyawan.",
      "projects.p3.role":
        "Kontributor backend dalam tim: mengembangkan API dengan NestJS dan PostgreSQL, bermitra dengan tim frontend VueJS, serta menangani perbaikan bug dan pengujian fitur.",
      "projects.p3.solution":
        "Modul HCMS termasuk exit-management karyawan, didukung API NestJS dan PostgreSQL, dengan kontrak API yang didefinisikan dan distabilkan di 10+ modul.",
      "projects.p3.result":
        "Mengurangi masalah produksi berulang hingga 70% melalui triage bug sistematis dan uji regresi sebelum rilis.",
      "projects.p4.type": "Proyek Tim",
      "projects.p4.title": "ERP Application for Traceability System",
      "projects.p4.problem":
        "Operasional traceability di 4 lokasi membutuhkan data yang konsisten antara frontend web dan aplikasi mobile Kotlin.",
      "projects.p4.role":
        "Kontributor backend dalam tim: membangun API dengan Laravel dan MySQL, berkolaborasi dengan tim frontend VueJS dan mobile Kotlin, serta terlibat dalam perbaikan bug dan pengujian fitur.",
      "projects.p4.solution":
        "Backend Laravel dan MySQL untuk sistem ERP traceability, terintegrasi dengan frontend VueJS dan aplikasi mobile Kotlin, dengan kontrak API dan model data yang tetap selaras di semua platform.",
      "projects.p4.result":
        "Digunakan di 4 lokasi operasional, dengan kontrak API dan model data yang selaras di platform web dan mobile.",

      "skills.eyebrow": "Keahlian & Tech Stack",
      "skills.title1": "Alat yang saya gunakan untuk",
      "skills.title2": "membuat semuanya bekerja.",
      "skills.sub":
        "Teknologi di balik setiap pekerjaan — dikelompokkan agar Anda cepat melihat di mana saya bisa berkontribusi di tim Anda.",
      "skills.g1.title": "Backend",
      "skills.g2.title": "Frontend",
      "skills.g3.title": "Basis Data",
      "skills.g4.title": "Deployment & Integrasi",
      "skills.g4.item1": "Deployment Linux",
      "skills.g4.item2": "Integrasi pihak ketiga",
      "skills.g4.item3": "Notifikasi email & WhatsApp",
      "skills.g5.title": "Sedang Dipelajari",
      "skills.g5.item1": "Golang — layanan API",
      "skills.g5.item2": "Flutter — aplikasi mobile",
      "skills.g5.item3": "Docker",
      "skills.langs.title": "Bahasa",
      "skills.langs.idName": "Indonesia",
      "skills.langs.idLevel": "Fasih",
      "skills.langs.enName": "Inggris",
      "skills.langs.enLevel": "Kemampuan Kerja Profesional",
      "skills.bootcamp":
        "Juga terlatih dalam Java Spring Boot (backend) dan React JS (frontend) melalui IT Bootcamp EnigmaCamp.",

      "process.eyebrow": "Cara Kita Bekerja Sama",
      "process.title1": "Proses yang jelas,",
      "process.title2": "dari awal sampai akhir.",
      "process.sub":
        "Empat langkah yang saling terhubung agar Anda selalu mendapat informasi dan kendali di setiap tahap.",
      "process.s1.step": "Langkah 01",
      "process.s1.title": "Pahami",
      "process.s1.body":
        "Kita mulai dari kebutuhan Anda. Saya mengklarifikasi masalah, pengguna, batasan, dan ruang lingkup agar yang dibangun benar-benar tepat sebelum menulis kode.",
      "process.s2.step": "Langkah 02",
      "process.s2.title": "Rancang",
      "process.s2.body":
        "Saya memetakan model data, kontrak API, dan alur pengguna bersama tim frontend dan mobile Anda, agar semua pihak membangun di atas cetak biru yang sama.",
      "process.s3.step": "Langkah 03",
      "process.s3.title": "Bangun",
      "process.s3.body":
        "Saya mengimplementasikan fitur dari awal hingga akhir dengan kode yang mudah dipelihara — backend, frontend, serta integrasi seperti notifikasi email atau WhatsApp.",
      "process.s4.step": "Langkah 04",
      "process.s4.title": "Rilis",
      "process.s4.body":
        "Kita menguji, meninjau, dan merilis bersama. Setelah peluncuran, saya tetap mendampingi untuk triage bug, uji regresi, dan penyempurnaan.",

      "faq.eyebrow": "FAQ",
      "faq.title1": "Pertanyaan umum,",
      "faq.title2": "jawaban yang jelas.",
      "faq.sub":
        "Jawaban singkat seputar layanan, teknologi, proses kerja, dan cara menghubungi saya.",
      "faq.q1": "Layanan apa yang Anda tawarkan?",
      "faq.a1":
        "Pengembangan backend dan REST API, pengembangan frontend, basis data dan pemodelan data, integrasi pihak ketiga dan notifikasi, deployment dan pemeliharaan, serta triage bug dan stabilisasi.",
      "faq.q2": "Teknologi apa yang Anda gunakan?",
      "faq.a2":
        "NestJS, ExpressJS, Node.js, Laravel, Vue 3, Angular, TypeScript, PostgreSQL, MySQL, dan Linux. Saat ini saya sedang mempelajari Golang, Flutter, dan Docker.",
      "faq.q3": "Bagaimana cara memulai kerja sama?",
      "faq.a3":
        "Kirim email ke ojulanam@gmail.com atau terhubung di LinkedIn. Kita mulai dengan mengklarifikasi kebutuhan Anda, lalu merancang model data dan kontrak API, membangun fitur, dan merilisnya bersama.",
      "faq.q4": "Di mana Anda berdomisili dan bagaimana cara menghubungi Anda?",
      "faq.a4":
        "Saya berdomisili di Cirebon, Jawa Barat, Indonesia. Anda dapat menghubungi saya melalui email di ojulanam@gmail.com atau LinkedIn di linkedin.com/in/m-sirojul-anam.",

      "contact.eyebrow": "Kontak",
      "contact.title1": "Mari bangun sesuatu",
      "contact.title2": "yang pas.",
      "contact.sub":
        "Punya ide produk, daftar fitur yang menunggu dikerjakan, atau masalah yang perlu diurai? Ceritakan apa yang sedang Anda kerjakan dan mari kita lihat bagaimana saya bisa membantu.",
      "contact.emailCta": "Kirim Email",
      "contact.linkedinCta": "Terhubung di LinkedIn",
      "contact.emailLabel": "Email",
      "contact.phoneLabel": "Telepon",
      "contact.linkedinLabel": "LinkedIn",
      "contact.locationLabel": "Lokasi",
      "contact.locationValue": "Cirebon, Jawa Barat, Indonesia",
      "contact.emailAria": "Kirim email ke M Sirojul Anam",
      "contact.phoneAria": "Telepon M Sirojul Anam di +62 838-2451-5757",
      "contact.linkedinAria":
        "Lihat profil LinkedIn M Sirojul Anam (terbuka di tab baru)",

      "footer.tagline":
        "Fullstack Engineer — merangkai setiap bagian produk Anda hingga utuh.",
      "footer.backTop": "Kembali ke atas",
      "footer.rights": "Seluruh hak cipta dilindungi.",
    },
  };

  /* ------------------------------------------------------------------------
     Language handling
     Priority:
       1. Saved choice in localStorage
       2. Device time zone (Indonesian zones -> id)
       3. Any other time zone -> en
       4. Time zone unavailable -> navigator.language starts with "id" ? id : en
     ------------------------------------------------------------------------ */

  const STORAGE_KEY = "sirojul-portfolio-lang";
  const SUPPORTED_LANGS = ["id", "en"];
  const INDONESIA_TIMEZONES = [
    "Asia/Jakarta",
    "Asia/Pontianak",
    "Asia/Makassar",
    "Asia/Jayapura",
  ];

  let currentLang = "en";

  const t = (key) => {
    const dict = translations[currentLang] || translations.en;
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(translations.en, key))
      return translations.en[key];
    return "";
  };

  function readSavedLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.includes(saved) ? saved : null;
    } catch (error) {
      // Storage can be blocked (private mode, privacy settings) — just skip it.
      return null;
    }
  }

  function saveLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Ignore: the language still switches for this page view.
    }
  }

  function detectLanguage() {
    const saved = readSavedLanguage();
    if (saved) return saved;

    let timeZone = "";
    try {
      const options = Intl.DateTimeFormat().resolvedOptions();
      timeZone = (options && options.timeZone) || "";
    } catch (error) {
      timeZone = "";
    }

    if (timeZone) {
      return INDONESIA_TIMEZONES.includes(timeZone) ? "id" : "en";
    }

    const browserLanguage = String(navigator.language || "").toLowerCase();
    return browserLanguage.startsWith("id") ? "id" : "en";
  }

  const FAQ_KEYS = [
    ["faq.q1", "faq.a1"],
    ["faq.q2", "faq.a2"],
    ["faq.q3", "faq.a3"],
    ["faq.q4", "faq.a4"],
  ];

  // Keep the FAQPage JSON-LD in sync with the visible FAQ language.
  function updateFaqStructuredData(lang) {
    const el = document.getElementById("structured-data");
    const dict = translations[lang];
    if (!el || !dict) return;
    try {
      const data = JSON.parse(el.textContent);
      const graph = Array.isArray(data["@graph"]) ? data["@graph"] : [data];
      const faq = graph.find((node) => node["@type"] === "FAQPage");
      if (!faq) return;
      faq.mainEntity = FAQ_KEYS.map(([questionKey, answerKey]) => ({
        "@type": "Question",
        name: dict[questionKey],
        acceptedAnswer: { "@type": "Answer", text: dict[answerKey] },
      }));
      el.textContent = JSON.stringify(data, null, 2);
    } catch (error) {
      /* Keep the static structured data if it cannot be updated. */
    }
  }

  function applyLanguage(lang, options = {}) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;

    document.documentElement.lang = lang;
    document.title = t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const value = t(el.dataset.i18nAlt);
      if (value) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const value = t(el.dataset.i18nAriaLabel);
      if (value) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      const value = t(el.dataset.i18nContent);
      if (value) el.setAttribute("content", value);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      btn.classList.toggle("is-active", isActive);
    });

    updateFaqStructuredData(lang);

    if (options.persist) saveLanguage(lang);
  }

  function initLanguageSwitch() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (!SUPPORTED_LANGS.includes(lang)) return;
        if (lang === currentLang) {
          saveLanguage(lang);
          return;
        }
        applyLanguage(lang, { persist: true });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Color theme (light / dark)
     Priority: saved choice in localStorage → system preference → light.
     The same detection runs in an inline script in <head> so the theme is
     applied before first paint.
     ------------------------------------------------------------------------ */

  const THEME_STORAGE_KEY = "sirojul-portfolio-theme";
  const THEME_COLORS = { light: "#00A9FF", dark: "#0B1220" };

  let currentTheme = "light";

  function readSavedTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "dark" || saved === "light" ? saved : null;
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // Ignore: the theme still switches for this page view.
    }
  }

  function systemPrefersDark() {
    try {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (error) {
      return false;
    }
  }

  function detectTheme() {
    return readSavedTheme() || (systemPrefersDark() ? "dark" : "light");
  }

  function applyTheme(theme, options = {}) {
    if (theme !== "dark" && theme !== "light") return;
    currentTheme = theme;
    const isDark = theme === "dark";

    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.dataset.theme = theme;

    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor)
      themeColor.setAttribute(
        "content",
        isDark ? THEME_COLORS.dark : THEME_COLORS.light,
      );

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      const labelKey = isDark ? "a11y.themeToLight" : "a11y.themeToDark";
      toggle.dataset.i18nAriaLabel = labelKey;
      toggle.setAttribute("aria-label", t(labelKey));
    }

    if (options.persist) saveTheme(theme);
  }

  function initTheme() {
    applyTheme(detectTheme());

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark", {
          persist: true,
        });
      });
    }

    let media = null;
    try {
      media = window.matchMedia("(prefers-color-scheme: dark)");
    } catch (error) {
      media = null;
    }
    if (media) {
      const onChange = (event) => {
        // Only follow system changes when the visitor has not picked a theme.
        if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
      };
      if (typeof media.addEventListener === "function")
        media.addEventListener("change", onChange);
      else if (typeof media.addListener === "function")
        media.addListener(onChange);
    }
  }

  /* ------------------------------------------------------------------------
     Hero puzzle — SVG clipPath jigsaw pieces
     Grid 3×3. Locked pieces stay assembled; corner pieces 2 (top-right),
     6 (bottom-left) and 8 (bottom-right) are loose. The face sits in the
     locked center/top-center pieces so it stays fully visible.
     ------------------------------------------------------------------------ */

  const PUZZLE = {
    cols: 3,
    rows: 3,
    width: 401,
    height: 480,
    imageSrc: "assets/FOTO.png",
    loose: [2, 6, 8],
    // Knob bulges for shared boundaries (canonical direction: left→right for
    // horizontal edges, top→bottom for vertical edges). Sign chooses the side.
    hTabs: {
      1: [-1, 1, -1],
      2: [1, -1, 1],
    },
    vTabs: {
      0: [1, -1],
      1: [-1, 1],
      2: [1, -1],
    },
  };

  const round2 = (value) => Math.round(value * 100) / 100;

  // One jigsaw edge from (x0,y0) to (x1,y1). tab = 0 → straight border line;
  // tab = ±1 → a knob bulging to the chosen side of the travel direction.
  function puzzleEdge(x0, y0, x1, y1, tab) {
    const end = `L ${round2(x1)} ${round2(y1)}`;
    if (!tab) return end;

    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    const side = tab > 0 ? 1 : -1;
    // Perpendicular normal, flipped by the tab sign.
    const nx = uy * side;
    const ny = -ux * side;

    // Normalized knob coordinates: u along the edge, w outward from the edge.
    const p = (u, w) =>
      `${round2(x0 + ux * len * u + nx * len * w)} ${round2(y0 + uy * len * u + ny * len * w)}`;

    return [
      `L ${p(0.385, 0)}`,
      `C ${p(0.392, 0.035)} ${p(0.35, 0.07)} ${p(0.35, 0.115)}`,
      `C ${p(0.35, 0.195)} ${p(0.405, 0.24)} ${p(0.5, 0.24)}`,
      `C ${p(0.595, 0.24)} ${p(0.65, 0.195)} ${p(0.65, 0.115)}`,
      `C ${p(0.65, 0.07)} ${p(0.608, 0.035)} ${p(0.615, 0)}`,
      `L ${round2(x1)} ${round2(y1)}`,
    ].join(" ");
  }

  function buildPiecePath(r, c, cw, ch) {
    const { cols, rows, hTabs, vTabs } = PUZZLE;
    const segments = [
      // top edge (left → right)
      [c * cw, r * ch, (c + 1) * cw, r * ch, r === 0 ? 0 : hTabs[r][c]],
      // right edge (top → bottom)
      [
        (c + 1) * cw,
        r * ch,
        (c + 1) * cw,
        (r + 1) * ch,
        c + 1 === cols ? 0 : vTabs[r][c],
      ],
      // bottom edge, reversed (right → left)
      [
        (c + 1) * cw,
        (r + 1) * ch,
        c * cw,
        (r + 1) * ch,
        r + 1 === rows ? 0 : -hTabs[r + 1][c],
      ],
      // left edge, reversed (bottom → top)
      [c * cw, (r + 1) * ch, c * cw, r * ch, c === 0 ? 0 : -vTabs[r][c - 1]],
    ];

    const parts = [`M ${round2(segments[0][0])} ${round2(segments[0][1])}`];
    segments.forEach((seg) =>
      parts.push(puzzleEdge(seg[0], seg[1], seg[2], seg[3], seg[4])),
    );
    parts.push("Z");
    return parts.join(" ");
  }

  function buildPuzzle() {
    const svg = document.getElementById("puzzleSvg");
    if (!svg) return;

    const SVG_NS = "http://www.w3.org/2000/svg";
    const XLINK_NS = "http://www.w3.org/1999/xlink";
    const { cols, rows, width, height, imageSrc, loose } = PUZZLE;
    const cw = width / cols;
    const ch = height / rows;

    const defs = document.createElementNS(SVG_NS, "defs");

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const index = r * cols + c;
        const d = buildPiecePath(r, c, cw, ch);
        const isLoose = loose.includes(index);

        const clipPath = document.createElementNS(SVG_NS, "clipPath");
        clipPath.setAttribute("id", `puzzle-clip-${index}`);
        const clipShape = document.createElementNS(SVG_NS, "path");
        clipShape.setAttribute("d", d);
        clipPath.appendChild(clipShape);
        defs.appendChild(clipPath);

        const piece = document.createElementNS(SVG_NS, "g");
        piece.setAttribute(
          "class",
          `piece piece--locked piece-${index}${isLoose ? " piece--loose" : ""}`,
        );
        piece.setAttribute("data-piece", String(index));

        const bob = document.createElementNS(SVG_NS, "g");
        bob.setAttribute("class", "piece-bob");

        const image = document.createElementNS(SVG_NS, "image");
        image.setAttribute("x", "0");
        image.setAttribute("y", "0");
        image.setAttribute("width", String(width));
        image.setAttribute("height", String(height));
        image.setAttribute("preserveAspectRatio", "xMidYMid meet");
        image.setAttribute("clip-path", `url(#puzzle-clip-${index})`);
        image.setAttribute("href", imageSrc);
        image.setAttributeNS(XLINK_NS, "xlink:href", imageSrc);
        bob.appendChild(image);

        const outline = document.createElementNS(SVG_NS, "path");
        outline.setAttribute("d", d);
        outline.setAttribute("class", "piece-line");
        bob.appendChild(outline);

        piece.appendChild(bob);
        svg.appendChild(piece);
      }
    }

    svg.insertBefore(defs, svg.firstChild);
  }

  function initPuzzle() {
    const wrap = document.getElementById("puzzleWrap");
    const button = document.getElementById("puzzle");
    const hintText = document.getElementById("puzzleHintText");
    if (!wrap || !button || !hintText) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function snapPuzzle() {
      if (wrap.classList.contains("is-snapped")) return;

      // Make sure the drift state is present so transitions animate from the
      // current resting position into the slot.
      wrap.classList.add("is-drifted");
      wrap.classList.add("is-snapped");
      button.classList.add("is-snapped");
      button.setAttribute("aria-pressed", "true");
      button.dataset.i18nAriaLabel = "hero.puzzleAriaDone";
      button.setAttribute("aria-label", t("hero.puzzleAriaDone"));
      hintText.dataset.i18n = "hero.puzzleDone";
      hintText.textContent = t("hero.puzzleDone");
    }

    button.addEventListener("click", snapPuzzle);
    button.addEventListener("mouseenter", snapPuzzle);

    // On load, loose pieces drift from further out to just short of their
    // slots. Wait for the photo so the motion is visible on first paint.
    let driftScheduled = false;
    function scheduleDrift() {
      if (driftScheduled) return;
      driftScheduled = true;
      const delay = prefersReducedMotion.matches ? 0 : 420;
      window.setTimeout(() => {
        wrap.classList.add("is-drifted");
      }, delay);
    }

    const preload = new Image();
    preload.onload = scheduleDrift;
    preload.onerror = scheduleDrift;
    preload.src = PUZZLE.imageSrc;
    if (preload.complete) scheduleDrift();
    // Safety net in case the image is slow.
    window.setTimeout(scheduleDrift, 1800);
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function setMenu(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.dataset.i18nAriaLabel = open ? "a11y.closeMenu" : "a11y.openMenu";
      toggle.setAttribute(
        "aria-label",
        t(open ? "a11y.closeMenu" : "a11y.openMenu"),
      );
      menu.hidden = !open;
    }

    toggle.addEventListener("click", () => setMenu(menu.hidden));

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (menu.hidden) return;
      const target = event.target;
      if (!menu.contains(target) && !toggle.contains(target)) setMenu(false);
    });

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const closeOnDesktop = (event) => {
      if (event.matches) setMenu(false);
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", closeOnDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Header shadow + scroll spy
     ------------------------------------------------------------------------ */

  function initScrollUi() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const sectionIds = [
      "help",
      "services",
      "experience",
      "projects",
      "skills",
      "process",
      "faq",
      "contact",
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section) => Boolean(section));
    const spyLinks = Array.from(
      document.querySelectorAll(
        '.nav-link[href^="#"], .mobile-link[href^="#"]',
      ),
    );

    function updateActiveNav() {
      const probe = window.scrollY + header.offsetHeight + 140;
      let currentId = "";
      sections.forEach((section) => {
        if (section.offsetTop <= probe) currentId = section.id;
      });

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && sections.length)
        currentId = sections[sections.length - 1].id;

      spyLinks.forEach((link) => {
        const isActive =
          link.getAttribute("href") === `#${currentId}` && currentId !== "";
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        updateActiveNav();
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */

  function initReveal() {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */

  function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function init() {
    applyLanguage(detectLanguage());
    initLanguageSwitch();
    initTheme();
    buildPuzzle();
    initPuzzle();
    initMobileMenu();
    initScrollUi();
    initReveal();
    setYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
