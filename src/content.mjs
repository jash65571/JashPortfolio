export const person = {
  name: 'Jash Patel',
  email: 'pateljash.6898@gmail.com',
  github: 'https://github.com/jash65571',
  linkedin: 'https://www.linkedin.com/in/jashpatel68/',
  location: 'Jersey City, NJ',
};

export const resume = {
  summary: 'Software engineer with 5+ years of experience building and supporting production web apps, APIs, and automation tools. Built REST APIs for order workflows and shared frontend components used across three game features. At ZT Systems, built Python tools that saved more than 10 hours of manual work each week.',
  skills: [
    ['Languages', 'Python, PHP, Java, JavaScript, TypeScript, SQL, Bash, HTML5, CSS3, Go'],
    ['Frontend', 'React.js, Next.js, Vue.js, Angular / AngularJS, Tailwind CSS, jQuery, React Query, web accessibility, responsive design'],
    ['Backend & APIs', 'Laravel, Node.js, REST APIs, GraphQL, FedEx APIs, PDFlib'],
    ['Databases', 'PostgreSQL, MySQL, MariaDB, Redis, query optimization and indexing'],
    ['Cloud & DevOps', 'AWS, Docker, Jenkins, GitLab CI/CD, Octopus Deploy, Linux'],
    ['Systems & Tools', 'Git, Jira, Tkinter, VMware, PXE boot, DHCP, Excel automation, Figma'],
  ],
};

export const experience = [
  {
    "company": "ABC Imaging",
    "role": "Software Developer",
    "dates": "Mar 2025 to present",
    "location": "Carlstadt, NJ",
    "description": "Refactor legacy order workflows into REST APIs, maintain internal production applications, and trace defects across frontend, backend, data, and deployments.",
    "points": [
      "Refactor legacy order, signage, and work-order logic into REST APIs so frontend and backend concerns are easier to separate, production fixes are easier to isolate, and new features can be added without extending tightly coupled legacy flows.",
      "Build and maintain FotoPrint, ABC2, DryInk, and related internal applications that support photo, signage, packaging, and order-processing workflows used by internal teams and enterprise customers.",
      "Investigate production defects across frontend, backend, database, and deployment layers; trace failures through application behavior and logs, implement fixes, and validate changes before release.",
      "Review teammates’ PHP and Java changes, help debug production issues, and apply reusable design patterns when refactoring older code to improve maintainability and reduce repeated logic."
    ],
    "tech": [
      "React",
      "PHP / Laravel",
      "REST APIs",
      "SQL",
      "Production debugging"
    ]
  },
  {
    "company": "ZT Systems",
    "role": "Software Developer",
    "dates": "Aug 2023 to Aug 2024",
    "location": "Jersey City, NJ",
    "description": "Built Python validation tools, automated Linux log collection, and helped factory and engineering teams resolve hardware and system setup issues.",
    "points": [
      "Built Python validation tools that inspect hardware and build data before test execution, catching setup problems earlier and saving more than 10 hours of manual checking each week.",
      "Automated collection of logs from Linux servers and correlated those logs with build records, giving engineering and factory teams a faster way to narrow down hardware and production failures.",
      "Developed a lightweight Tkinter desktop interface around Python validation workflows so operators could run repeatable checks without needing command-line knowledge.",
      "Ran and validated operating-system image tests through PXE infrastructure and VMware hosts before release, helping confirm that builds and deployment images behave correctly in the target environment.",
      "Worked directly with factory and engineering teams to troubleshoot DHCP, networking, BIOS, and system-configuration issues that blocked or slowed test runs, then verify fixes against the affected workflow."
    ],
    "tech": [
      "Python",
      "Linux",
      "Tkinter",
      "VMware",
      "PXE",
      "DHCP"
    ]
  },
  {
    "company": "Savvology Games",
    "role": "Frontend Developer",
    "dates": "Jan 2020 to Mar 2023",
    "location": "Jersey City, NJ",
    "description": "Built game screens, dashboards, and reusable web components. Worked with backend engineers to improve API flows, error handling, and client-side performance.",
    "points": [
      "Built game screens, user dashboards, and interactive web interfaces using React, Next.js, Angular, TypeScript, Tailwind CSS, and GraphQL across multiple product features.",
      "Translated product and design requirements into reusable frontend components, creating shared UI building blocks that were reused across three game features and reduced duplicate implementation work.",
      "Improved page performance by reducing unnecessary API requests, simplifying client-side data flows, and moving heavier processing to backend services when work did not need to run in the browser.",
      "Partnered with backend engineers to debug API failures, reconcile mismatched request and response formats, and make frontend integrations more reliable as backend contracts changed.",
      "Added client-side error handling and lightweight caching around game and dashboard flows to reduce failed sessions and avoid repeated requests for data that could be reused safely."
    ],
    "tech": [
      "React",
      "Next.js",
      "TypeScript",
      "Angular",
      "Tailwind CSS",
      "GraphQL"
    ]
  }
];

export const projects = [
  {
    slug: 'abc-imaging', number: '01', title: 'ABC Imaging', subtitle: 'The system behind the print.', category: 'Production systems', status: 'Employed work', year: '2025 to present',
    intro: 'Modernizing the software that moves an order from a screen into production, packaging, and shipping.',
    role: 'Software Developer · ABC Imaging', tech: ['React', 'PHP / Laravel', 'REST APIs', 'SQL', 'FedEx APIs', 'Docker', 'Jenkins', 'AWS'],
    lead: 'A production order is more than a row in a database. It has artwork, work orders, packaging rules, shipping details, and people waiting for the next step.',
    problem: 'EPOD had a legacy PHP/jQuery codebase with tightly connected order and workflow logic. Changing one part of the flow could make production issues hard to isolate. Internal users also needed a faster, clearer interface.',
    sections: [
      { title: 'Modernize around the work.', body: 'My work moves EPOD toward PHP/Laravel services and a React frontend. I refactor order, signage, and work-order logic into REST APIs so interface changes and business rules are easier to reason about on their own.' },
      { title: 'Get the operational details right.', body: 'I implement FedEx shipping, dynamic packaging, and billing validation. These are the places where a small software error becomes a manual correction for someone else. My focus is on catching those mistakes within the workflow.' },
      { title: 'Own the release, too.', body: 'I build Docker images and Jenkins deployment pipelines for applications running on AWS. When an issue reaches production, I trace it across the interface, backend, database, and deployment logs, then validate the fix before release.' },
      { title: 'A connected family of applications.', body: 'Alongside EPOD, I build and maintain FotoPrint, ABC2, DryInk, and related tools for photo, signage, packaging, and order processing. I also review PHP and Java changes and help teammates debug production issues.' },
    ],
    metrics: [],
    takeaway: 'The hard part is preserving the work people depend on while changing the software underneath it. Clear service boundaries, validation, and repeatable releases make that work safer.',
    note: 'This case study describes my contribution to employer-owned systems. The diagrams are high-level explanations, not internal screens or source code.',
    links: [],
  },
  {
    slug: 'taskono', number: '02', title: 'TASKONO', subtitle: 'Small tools. Built to be useful.', category: 'Live developer product', status: 'Live · 20 tools', year: '2026',
    intro: 'Twenty free browser-first tools for writing, time, PDFs, OCR, images, and printable documents.',
    role: 'Creator · Product and full-stack engineering', tech: ['Astro', 'React', 'TypeScript', 'Cloudflare Pages', 'PDF & OCR', 'Vitest', 'Playwright'],
    lead: 'The best utility is the one someone can open, finish a task with, and trust.',
    problem: 'Everyday tasks such as counting PDF words, making a timesheet, or reading a scan often require accounts, uploads, or paid tools. I wanted to build fast, clear alternatives that do the useful work right in the browser.',
    sections: [
      { title: 'Design a family, not a pile of demos.', body: 'TASKONO has 20 live tools across work and time, text and writing, PDF and documents, and images. Shared page structure, input patterns, exports, guides, and navigation keep each tool easy to learn without losing its own purpose.' },
      { title: 'Keep file work in the browser.', body: 'Tools use local processing for text, PDF, OCR, image editing, and printable files. People can review, correct, copy, and download the result without uploading their private documents for processing or creating an account.' },
      { title: 'Test the awkward cases.', body: 'PDFs can have missing text layers, OCR can be uncertain, and printable QR sheets can have unused labels. I build warnings, previews, limits, cancellation, and real export checks into the workflow. Unit and browser tests protect those edge cases.' },
      { title: 'Ship and observe responsibly.', body: 'Astro serves fast static pages; React powers the interactive tools. Cloudflare Pages hosts releases. Search metadata, guides, browser testing, and consent-aware analytics help me improve the site without making traffic or indexing claims.' },
    ],
    metrics: [['20', 'live browser tools'], ['4', 'tool categories'], ['0', 'accounts required']],
    takeaway: 'Useful engineering is not measured by how many controls a screen has. It is measured by how reliably someone can finish their task.',
    note: 'Live product reviewed November 2026. Tool count and features describe the public site at that time. Private repository; no claims of user counts, revenue, or search rankings.',
    links: [{label:'Visit TASKONO',href:'https://taskono.com/'},{label:'Try PDF Word Counter',href:'https://taskono.com/pdf-word-counter/'}],
  },
  {
    slug: 'careview', number: '03', title: 'Careview Specialty Pharmacy', subtitle: 'A careful storefront and staff workflow.', category: 'Client web platform', status: 'Built · launch checks', year: '2026',
    intro: 'A responsive pickup-only pharmacy storefront paired with a protected staff workspace.',
    role: 'Client project · Full-stack engineering', tech: ['React', 'TypeScript', 'Vinext', 'Cloudflare Workers', 'D1', 'R2'],
    lead: 'A storefront is not ready when the pages look finished. Orders, stock, staff access, and launch rules must agree.',
    problem: 'The client needed a clear public shopping flow and a separate staff area for products, stock, orders, and store settings. Business and health-related workflows also needed strict boundaries before launch.',
    sections: [
      { title: 'Connect the customer and staff journeys.', body: 'I built catalog and search views, product pages, a pickup cart, and guest order flows. The admin area manages products, categories, stock, order states, business hours, and publishing from one workspace.' },
      { title: 'Protect the state behind each request.', body: 'Checkout calculates totals on the server, verifies quantities, reserves stock atomically, and handles repeated requests. Staff routes check access and use protected sessions; private document routes are not public storefront pages.' },
      { title: 'Make launch gates real.', body: 'Pickup ordering depends on approved store details, policies, notifications, and data review. Prescription upload paths remain disabled until the client approves the required hosting and operational checks. No compliance certification is implied.' },
      { title: 'Verify before publishing.', body: 'Type checks, build checks, route and domain tests, and mobile browser reviews cover the main flows. DNS activation, real catalog data, email delivery, and final owner approval remain separate launch tasks.' },
    ],
    metrics: [],
    takeaway: 'For a business app, a safe and clear boundary between built features and approved operations matters as much as the interface.',
    note: 'The codebase is private. This is a pre-launch engineering case study; the custom domain and live order operations are not presented as verified.',
    links: [],
  },

  {
    slug: 'sparemeet', number: '04', title: 'SpareMeet', subtitle: 'Inventory with a memory.', category: 'Full-stack product', status: 'Built · pre-launch', year: '2026',
    intro: 'An inventory and storefront system for used phone parts, with stock history and physical location tracking.',
    role: 'Independent project · Full-stack development', tech: ['Astro', 'React', 'TypeScript', 'Cloudflare D1', 'R2', 'Drizzle'],
    lead: 'Two phone screens can share a model number and still be very different products. Condition, compatibility, testing, and stock history need to survive every step of the sale.',
    problem: 'A repair shop needs to manage individual used parts, explain their condition, and keep a public catalog aligned with staff inventory. A simple product table cannot capture that whole lifecycle.',
    sections: [
      { title: 'Model the part before the storefront.', body: 'The application separates inventory state from publication state. A part can move through review, availability, reservation, sale, return, repair, or archive. A shared lifecycle module checks allowed transitions and records the right kind of history event.' },
      { title: 'Treat checkout as a request.', body: 'Checkout revalidates the cart against the live catalog before creating a pending-review order. A repeat submission uses an idempotency key. Stock reservation belongs to shop confirmation, so sending a request and accepting an order remain separate actions.' },
      { title: 'Build for the people at the counter.', body: 'The staff flow covers intake, condition, compatibility, nested physical locations, commercial details, and review. Location records connect each part to its shop, rack, and bin. The public side turns that inventory into a searchable catalog. Role checks protect staff and financial actions.' },
      { title: 'Plan for running it.', body: 'The repo includes migration and backup tools, a restore test, deployment smoke checks, accessibility checks, and staff guides. Production infrastructure, real inventory onboarding, and shop policy decisions remain part of the launch work.' },
    ],
    metrics: [['9', 'inventory states'], ['2', 'separate state models'], ['1', 'order for a repeated request']],
    takeaway: 'A useful commerce system starts with accurate stock and clear promises. The data model has to describe what the shop can actually fulfill.',
    note: 'Codebase reviewed in November 2026. Owner-run deployment and inventory onboarding remain. This is not a claim of live customers or revenue. Source is private.',
    links: [],
  },
  {
    slug: 'replyproof', number: '05', title: 'ReplyProof', subtitle: 'Catch the unanswered question.', category: 'Web & browser extension', status: 'Live web product', year: '2026',
    intro: 'An email reply checker with a Gmail extension, subscription billing, and a small, focused workflow.',
    role: 'Independent project · Product and full-stack development', tech: ['Next.js', 'React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Stripe', 'Manifest V3'],
    lead: 'A reply can be well written and still miss the question. ReplyProof checks what a message asked against what the draft actually answers.',
    problem: 'Requests, dates, and attachment promises get buried in email threads. People need a final check close to the draft, without handing over the Send button.',
    sections: [
      { title: 'Keep the interaction small.', body: 'The web checker accepts a thread and a draft, then shows what is answered, partial, or missing. The Gmail extension brings that result into the compose flow. The user keeps control of editing and sending.' },
      { title: 'Connect the whole product.', body: 'The project includes Stripe Checkout, subscription webhooks, a customer billing portal, license validation, and recovery. The website and extension share the same paid-access model.' },
      { title: 'Make billing states explicit.', body: 'The server verifies the expected product and price, payment state, and active subscription before granting a license. Webhook handling accounts for duplicate and stale events. Focused tests cover unpaid checkouts, canceled subscriptions, unknown prices, and older updates.' },
      { title: 'Put boundaries around usage.', body: 'Server-side limits cover checks, checkout, billing, recovery, and event routes. Free usage is checked against device and network buckets. Launch totals track key actions without storing email text as inbox history.' },
    ],
    metrics: [['2', 'surfaces: web and Gmail'], ['1', 'shared license system'], ['0', 'sending permissions requested']],
    takeaway: 'The product is the whole path: a useful result, a clear purchase flow, working recovery, and correct access when a subscription changes.',
    note: 'The web product is live. The extension is offered as a downloadable beta; this portfolio does not claim a Chrome Web Store launch or user counts.',
    links: [{label:'Visit ReplyProof',href:'https://replyproof.tech/'}],
  },
  {
    slug: 'one-favor', number: '06', title: 'ONE FAVOR', subtitle: 'A small puzzle. A real state machine.', category: 'Interactive product', status: 'Browser game', year: '2026',
    intro: 'A neighborhood trading puzzle with 100 levels, one shared ruleset, and hints that solve from your current state.',
    role: 'Independent project · Game and frontend development', tech: ['React', 'TypeScript', 'Vite', 'BFS solver', 'Vitest', 'Playwright'],
    lead: 'Carry one item. Trade with a neighbor. Leave everyone with what they want. The rules fit in a sentence; the order of your choices makes the puzzle.',
    problem: 'A puzzle game needs its rules, hints, undo, and saved progress to agree. If the interface has a different idea of a legal move than the solver, the whole game loses trust.',
    sections: [
      { title: 'One source of truth for a move.', body: 'Framework-independent rules define legal trades and winning states. Input paths share the same trade command. The React interface displays the state; the game rules do not depend on React.' },
      { title: 'Hints that meet you where you are.', body: 'A breadth-first search explores legal states from the current holdings. It finds a path forward after the player takes a different route, instead of replaying a fixed answer. Undo brings back a prior snapshot.' },
      { title: 'Grow content without breaking progress.', body: 'The campaign contains 100 frozen level definitions across ten chapters. Content tooling checks solvability and structure. Existing level IDs stay stable, and versioned saves protect the progression contract.' },
      { title: 'Make the phone the starting point.', body: 'The browser game uses a shared DOM interface, large touch targets, clear item ownership, keyboard controls, and a service worker for offline use. Automated checks cover rules, content, persistence, and browser flows.' },
    ],
    metrics: [['100', 'levels in the full game'], ['10', 'chapters'], ['1', 'ruleset for moves and hints']],
    takeaway: 'Separating the game rules from the renderer makes the product easier to test, extend, and trust.',
    note: 'The playable excerpt below adapts three original starter boards for this portfolio. It is a small demo, not the full campaign. Source for the full game is private.',
    links: [],
  },
  {
    slug: 'network-discovery', number: '07', title: 'Network Discovery', subtitle: 'Find what is actually connected.', category: 'Python & systems', status: 'Public source', year: '2026',
    intro: 'A Python command-line tool for local network discovery, open-port checks, and mDNS services.',
    role: 'Independent project · Python development', tech: ['Python', 'asyncio', 'Scapy', 'psutil', 'zeroconf', 'Rich'],
    lead: 'A laptop can have Wi-Fi, Ethernet, and a tether connected at once. A network tool needs to inspect the interface you selected, not whichever route the operating system prefers.',
    problem: 'The tool needs to identify devices on a selected local network and combine host discovery, open ports, and advertised services into one readable result.',
    sections: [
      { title: 'Use the network that was requested.', body: 'The code binds mDNS to the chosen interface and TCP connections to its source address. That prevents a scan on one interface from quietly using another route.' },
      { title: 'Bound the parallel work.', body: 'Async TCP checks share a semaphore capped at 50 concurrent connections. Port scans and mDNS discovery run in parallel, while blocking service discovery runs through asyncio.to_thread.' },
      { title: 'Handle real machine constraints.', body: 'ARP discovery uses Scapy. When the platform or permissions prevent it from working, the tool can fall back to ICMP. Results merge by IP address and export as a Rich table or JSON.' },
      { title: 'Be clear about its limits.', body: 'This is an IPv4 local-network tool. It does not claim IPv6 discovery, vendor fingerprinting, or comprehensive retries. The README documents Windows and Linux use, the problems encountered, and where AI review helped.' },
    ],
    metrics: [['50', 'concurrent TCP connections maximum'], ['3', 'discovery signals'], ['2', 'output formats']],
    takeaway: 'A correct tool needs careful boundaries: which interface, how much concurrency, and what happens when a dependency is unavailable.',
    note: 'Designed for networks the operator owns or is authorized to inspect. This portfolio does not run network scans.',
    links: [{label:'Read the source',href:'https://github.com/jash65571/avida-network-discovery'}],
  },
  {
    slug: 'tryapplynow', number: '08', title: 'TryApplyNow', subtitle: 'Search is a data problem.', category: 'Search & data', status: 'Live job board', year: '2026',
    intro: 'A live job board for AI training and engineering roles, built on lessons from a broader job-search platform.',
    role: 'Independent project · Product, full-stack, and data engineering', tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'REST APIs', 'Background jobs'],
    lead: 'A job-search page is only useful if the data behind it is current, distinct, and searchable. The interface is the last step in a much larger system.',
    problem: 'Job records arrive from different sources, with different titles, locations, formats, and update patterns. Search needs to make that information useful without turning every query into a scan of the whole dataset.',
    sections: [
      { title: 'Build the pipeline behind the listings.', body: 'The earlier platform’s ingestion system brings together employer ATS adapters, feeder APIs, and direct job-search API results. Most sources land in a raw-job table first. A normalization process handles fingerprints and duplicates before promoting records into the main job table. Queued enrichment adds work model, seniority, and sector data.' },
      { title: 'Connect different hiring systems.', body: 'The codebase includes adapters for systems such as Greenhouse, Lever, Ashby, SmartRecruiters, and Workday. Source records hold adapter keys, board configuration, and polling settings. Scheduled jobs, retries, rate limits, and budget guards make collection an operating concern as well as an integration task.' },
      { title: 'Put search close to the data.', body: 'The documented search system uses weighted PostgreSQL full-text vectors for title, company, and description. A GIN index supports retrieval, and database functions return ranked IDs for the public search flow.' },
      { title: 'Treat public search as a real product.', body: 'The public job search uses URL-based queries and server rendering. Filter flows cover location, work model, job type, freshness, and salary data, while detail pages connect users to employer application pages.' },
      { title: 'Carry the workflow through to the resume.', body: 'The resume system covers PDF and DOCX uploads, per-user file storage, structured resume data, inline edits, job-specific tailoring, and document export. Separate API routes and UI steps connect upload, parsing, review, and download. Account and extension features make this a complete product beyond the public search page.' },
      { title: 'Return with a tighter scope.', body: 'The earlier product combined a broad data pipeline, accounts, resume tools, and an extension. Running that scope became too costly. The live site now focuses on job discovery, including AI training and engineering roles, country eligibility, and links to original employer applications.' },
    ],
    metrics: [],
    takeaway: 'A feature can work and still be too expensive to keep. Operating cost is part of the design, especially when fresh data is the product.',
    note: 'TryApplyNow is live at tryapplynow.com. This case study also describes the earlier platform’s ingestion, database, account, and resume systems; those earlier features are not a promise of what the current public site offers. Source is private.',
    links: [{label:'Visit tryapplynow.com',href:'https://tryapplynow.com/'}],
  },
  {
    "slug": "time-heist",
    "number": "09",
    "title": "TIME HEIST",
    "subtitle": "The past is still touchable.",
    "category": "Creative frontend",
    "status": "Live experiment",
    "year": "2026",
    "intro": "A webpage where you draw a lens into its past and drag real objects back into the present.",
    "role": "Creator · Frontend development and interaction design",
    "tech": [
      "React",
      "TypeScript",
      "Three.js",
      "Vite",
      "CSS clipping",
      "GitHub Pages"
    ],
    "lead": "What if a page’s history was something you could reach through? TIME HEIST turns saved UI state into a place you can explore.",
    "problem": "The experiment needed to make two moments feel present on one screen. A convincing lens had to reveal real page history, and a photo dragged out of it had to remain a working object.",
    "sections": [
      {
        "title": "Show two moments on one page.",
        "body": "The current canvas and the past share the same state model. A clipped DOM layer shows the snapshot at the lens time while the rest of the page stays live. Moving the lens changes where you see that history."
      },
      {
        "title": "Bring an object across the boundary.",
        "body": "Pointer events track a photo as it crosses the lens edge. Releasing it in the present creates a new object with its own ID, position, and source timestamp. The original snapshot stays intact."
      },
      {
        "title": "Let people make their own history.",
        "body": "Visitors can edit the heading, change the light, move photos, and remove them. Each change adds a snapshot. The timeline can return to a specific entry, and the session survives a reload in local browser storage."
      },
      {
        "title": "Keep the effect within reach.",
        "body": "The mobile interface pairs a large time slider with a tap-to-recover button. Keyboard controls, native dialogs, and reduced-motion settings offer other ways to use it. Three.js renders the background scene, with a CSS fallback when WebGL is unavailable."
      }
    ],
    "metrics": [
      [
        "2",
        "page moments visible at once"
      ],
      [
        "12",
        "focused history-engine tests"
      ],
      [
        "0",
        "backend services required"
      ]
    ],
    "takeaway": "A striking interaction earns its place when the state underneath it is just as deliberate as the effect on screen.",
    "note": "A live frontend experiment hosted on GitHub Pages. Visual direction draws from Lusion; the code and artwork were created for this project. The screenshot above is captured from the working site.",
    "links": [
      {
        "label": "Open TIME HEIST",
        "href": "https://jash65571.github.io/time-heist/"
      },
      {
        "label": "View source on GitHub",
        "href": "https://github.com/jash65571/time-heist"
      }
    ]
  },
  {
    slug: 'jobnexa', number: '10', title: 'JobNexa', subtitle: 'Swipe through jobs. Apply on your terms.', category: 'Independent product', status: 'Will be live soon', year: '2026',
    intro: 'A swipe-based job search app for finding roles, saving good matches, and reviewing applications before you send them.',
    role: 'Creator · Product and full-stack development', tech: ['Astro', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2'],
    lead: 'Finding the right job and filling out the same form are two different problems.',
    problem: 'Job seekers jump between listings, résumé files, and application forms. I’m building one place to sort through roles and prepare the details needed to apply.',
    sections: [
      { title: 'Start with a profile you can check.', body: 'Upload a résumé to start a profile, then review what was pulled from it. Fields that can’t be read stay blank instead of being guessed.' },
      { title: 'Make job discovery quick.', body: 'Browse one card at a time, filter the listings, and save or skip roles as you go. Saved jobs stay with your account so you can come back later.' },
      { title: 'Keep review separate from submission.', body: 'See the résumé and answers before you apply. A draft is not a submission, and a status only says submitted when the employer confirms it.' },
    ],
    metrics: [],
    takeaway: 'Swiping should make it easier to find a role, without taking control of the application away from the person sending it.',
    note: 'JobNexa is in development and is not open to the public yet.',
    links: [],
  },
];

export const otherProjects = [
  { title:'FlipStitch',category:'Interactive',year:'2026',description:'A React Native / Expo puzzle with 20 validated hoops, a pure TypeScript solver, undo, and local progress.',tech:'React Native · Expo · TypeScript',href:'https://github.com/jash65571/Flipstitch',status:'Prototype' },
  { title:'RIPPLE',category:'Interactive',year:'2026',description:'A cause-and-effect browser puzzle. One plan is tested against several known futures in a harbor district.',tech:'TypeScript · React · Three.js',href:'https://github.com/jash65571/RIPPLE',status:'Prototype' },
  { title:'Tariff Verify',category:'Web',year:'2026',description:'A Next.js web application exploring tariff information and verification workflows.',tech:'Next.js · TypeScript',href:'https://github.com/jash65571/tariff-varify',status:'Prototype' },
  { title:'Manuscript Reviewer',category:'Systems',year:'2026',description:'A local video review engine for frame ledgers, shot boundaries, audio evidence, and caption readiness.',tech:'Python · FFmpeg · TypeScript · Tauri',href:'https://github.com/jash65571/annotation',status:'Public source' },
];
