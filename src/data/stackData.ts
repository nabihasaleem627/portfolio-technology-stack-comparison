// ─── Stack Definitions ───────────────────────────────────────────────────────

export interface Pro { text: string }
export interface Con { text: string }

export interface StackOption {
  id: string
  rank: number
  badge: string
  badgeColor: string
  name: string
  tagline: string
  accentColor: string        // Tailwind bg class
  accentText: string         // Tailwind text class
  accentBorder: string       // Tailwind border class
  accentLight: string        // Tailwind light bg class
  icon: string               // emoji
  technologies: string[]
  techDetails: string
  howToBuild: string[]
  hostingPlatforms: { name: string; url: string }[]
  requiresBackend: boolean
  backendNote: string
  pros: string[]
  cons: string[]
  tradeoffs: string
}

export const stacks: StackOption[] = [
  {
    id: "option-a",
    rank: 1,
    badge: "Option A",
    badgeColor: "emerald",
    name: "HTML + CSS + Vanilla JS",
    tagline: "Simplest — Zero build step, pure browser code",
    accentColor: "bg-emerald-500",
    accentText: "text-emerald-700",
    accentBorder: "border-emerald-400",
    accentLight: "bg-emerald-50",
    icon: "🌿",
    technologies: ["HTML5", "CSS3 / CSS Variables", "Vanilla JavaScript (ES6+)", "GitHub Pages"],
    techDetails:
      "Pure browser-native stack. No frameworks, no build tools, no package managers — just .html, .css, and .js files linked together. You can use a few micro-libraries (e.g., Lightbox.js for galleries) loaded via CDN script tags without needing npm.",
    howToBuild: [
      "Create a single index.html with semantic sections (Home, About, Skills, Projects, Certifications, Resume, Contact) or multiple .html pages.",
      "Style everything with a single styles.css. Use CSS Grid and Flexbox for layout, CSS custom properties for theming, and CSS animations for hover effects.",
      "Write a small main.js to handle: mobile hamburger menu toggle, smooth scrolling, project card rendering from a JS array, and a lightbox for certificate images.",
      "Embed GitHub repo links as anchor tags. For live demos, embed an <iframe> where the demo supports it, or use a thumbnail + link pattern.",
      "Upload the folder to a GitHub repository and enable GitHub Pages in the repo settings. Done — your site is live.",
    ],
    hostingPlatforms: [
      { name: "GitHub Pages", url: "https://pages.github.com" },
      { name: "Netlify Drop (drag-and-drop)", url: "https://netlify.com" },
      { name: "Cloudflare Pages", url: "https://pages.cloudflare.com" },
    ],
    requiresBackend: false,
    backendNote:
      "No backend needed. The contact form can use a free service like Formspree or Web3Forms that handles form submissions without any server code.",
    pros: [
      "Zero setup time — write code, open browser, see result immediately",
      "No build errors, no dependency conflicts, no npm audit warnings",
      "Fastest possible load time — no JS framework overhead",
      "GitHub Pages hosts it for free with zero configuration",
      "Easy for recruiters to inspect your source code directly",
      "Runs offline or on any static host without modification",
    ],
    cons: [
      "DOM manipulation by hand becomes tedious as page complexity grows",
      "No component reuse — copy-pasting HTML for similar cards is error-prone",
      "No hot module reloading — you refresh the browser manually",
      "CSS naming conflicts are common without a methodology (BEM, etc.)",
      "Adding features later (like a blog or filter system) requires manual plumbing",
      "Less impressive on a developer résumé compared to a modern stack",
    ],
    tradeoffs:
      "You trade developer ergonomics for maximum simplicity. The site will be fast and easy to host but increasingly hard to maintain as content grows. Adding a new project means copy-pasting HTML; a typo in one card does not cascade but you also get no type safety to catch it. Ideal if your deadline is days, not weeks.",
  },
  {
    id: "option-b",
    rank: 2,
    badge: "Option B",
    badgeColor: "violet",
    name: "React + Vite + Tailwind CSS",
    tagline: "Balanced — Component-driven, modern tooling, still static",
    accentColor: "bg-violet-500",
    accentText: "text-violet-700",
    accentBorder: "border-violet-400",
    accentLight: "bg-violet-50",
    icon: "⚛️",
    technologies: [
      "React 18 (JSX components)",
      "Vite (build tool & dev server)",
      "Tailwind CSS (utility-first styling)",
      "React Router v6 (client-side routing)",
      "Vercel / Netlify / GitHub Pages",
    ],
    techDetails:
      "A modern static site built with React but compiled to plain HTML/CSS/JS at build time. Vite replaces Create React App and is dramatically faster. Tailwind eliminates the need to write custom CSS files. You already know React, so the learning curve here is near zero — it is mostly about project organisation.",
    howToBuild: [
      "Scaffold: `npm create vite@latest portfolio -- --template react`. Install Tailwind CSS via the official Vite guide.",
      "Create one component per section: <Hero />, <About />, <Skills />, <Projects />, <Certifications />, <Resume />, <Contact />. Compose them inside App.jsx or use React Router for true multi-page navigation.",
      "Store all project data (title, description, stack tags, GitHub URL, demo URL, screenshot path) in a plain JS/TS array in src/data/projects.js. Map over it to render <ProjectCard /> components — change data in one place, every card updates automatically.",
      "Use Tailwind's grid utilities for a responsive project grid. Add a stack-tag filter with a simple useState hook — no external library needed.",
      "For the certificate gallery, store image paths in a similar array and use a lightbox library like yet-another-react-lightbox (free, tiny). Embed demo iframes with a loading='lazy' attribute.",
      "Run `npm run build` to generate a dist/ folder of pure static files. Push to GitHub and connect to Vercel — auto-deploys on every git push.",
    ],
    hostingPlatforms: [
      { name: "Vercel (recommended)", url: "https://vercel.com" },
      { name: "Netlify", url: "https://netlify.com" },
      { name: "GitHub Pages (needs base path config)", url: "https://pages.github.com" },
      { name: "Cloudflare Pages", url: "https://pages.cloudflare.com" },
    ],
    requiresBackend: false,
    backendNote:
      "Still no backend required. Contact form: use EmailJS (free tier, 200 emails/month) or Formspree. GitHub data: fetch directly from GitHub's public REST API (api.github.com/users/{username}/repos) client-side — no server needed.",
    pros: [
      "You already know React — no new language or paradigm to learn",
      "Component reuse eliminates copy-paste errors; one ProjectCard renders all projects",
      "Tailwind makes responsive design fast — no switching between HTML and CSS files",
      "Vite's hot reload makes development feel instant",
      "Easily add interactivity later: project filters, dark mode, animations",
      "Vercel's free tier includes CI/CD, preview deployments, and a CDN — no manual uploads",
      "Looks professional on a résumé: React + Vite + Tailwind is the current industry standard",
      "Can grow into a Next.js app later with minimal refactoring",
    ],
    cons: [
      "Initial setup takes ~30–60 minutes (Vite + Tailwind config, folder structure)",
      "Build step required — you cannot just open index.html in a browser",
      "Slightly larger bundle than Vanilla JS (though Vite tree-shakes aggressively)",
      "React Router adds complexity if you want true SEO-friendly multi-page URLs",
      "Node.js and npm must be installed locally for development",
    ],
    tradeoffs:
      "You trade a slightly longer setup for dramatically better maintainability. Adding a new project means adding one object to a JS array — the component does the rest. The site is still 100% static (no server costs, no database). This is the sweet spot: it uses tools you already know, it is free, and it looks like the work of a real front-end developer.",
  },
  {
    id: "option-c",
    rank: 3,
    badge: "Option C",
    badgeColor: "sky",
    name: "Next.js + Tailwind CSS + Headless CMS",
    tagline: "Most Powerful — SSG/SSR, CMS-driven, enterprise-grade",
    accentColor: "bg-sky-500",
    accentText: "text-sky-700",
    accentBorder: "border-sky-400",
    accentLight: "bg-sky-50",
    icon: "🚀",
    technologies: [
      "Next.js 14 (App Router, SSG/SSR)",
      "Tailwind CSS",
      "Contentful / Sanity.io (Headless CMS — free tier)",
      "TypeScript",
      "Vercel (native Next.js host)",
    ],
    techDetails:
      "Next.js is a React meta-framework that adds server-side rendering, static site generation, image optimisation, file-based routing, and API routes on top of React. Pairing it with a headless CMS (Contentful or Sanity.io, both free for personal use) means non-technical editors can update content without touching code — though for a solo portfolio, this is largely overkill.",
    howToBuild: [
      "Scaffold: `npx create-next-app@latest portfolio --typescript --tailwind`. Select the App Router option.",
      "Create a Contentful or Sanity account. Define content types: Project, Certification, SkillCategory. Each project entry has fields: title, slug, description (rich text), techStack (tags), githubUrl, demoUrl, coverImage.",
      "In Next.js, create page components at app/projects/page.tsx. Use generateStaticParams() to pre-render each project detail page at build time (Static Site Generation). The result is fully static HTML with zero server costs.",
      "Fetch CMS data at build time using the CMS's JavaScript SDK. Images are automatically optimised by Next.js's <Image /> component — resized, converted to WebP, and lazy-loaded.",
      "Use Next.js API routes (app/api/contact/route.ts) for the contact form instead of a third-party service — though this makes the app server-dependent unless you switch to static export.",
      "Deploy to Vercel. Add your CMS API key as an environment variable in the Vercel dashboard. Trigger rebuilds via CMS webhooks when you update content.",
    ],
    hostingPlatforms: [
      { name: "Vercel (native — recommended)", url: "https://vercel.com" },
      { name: "Netlify (Next.js adapter required)", url: "https://netlify.com" },
    ],
    requiresBackend: false,
    backendNote:
      "Static export mode (output: 'export' in next.config.js) eliminates the need for a server entirely. If you use API routes (e.g., for the contact form), Vercel runs them as serverless functions for free within generous limits. The CMS is a third-party SaaS — you do not host it.",
    pros: [
      "Built-in image optimisation — Next.js resizes, compresses, and lazy-loads every image automatically",
      "File-based routing is intuitive — create a file, get a URL",
      "CMS allows content updates without redeploying code",
      "Excellent SEO out of the box: SSG pre-renders HTML with full meta tags",
      "TypeScript strict mode catches bugs before the browser does",
      "Scales to a full blog, case studies, or client work showcase with no architecture change",
      "Impressive to employers in a full-stack or engineering role",
    ],
    cons: [
      "Significant setup overhead: Next.js config, CMS account, content types, API keys, environment variables",
      "CMS adds a second system to maintain — change a content model and you must update your TypeScript types too",
      "App Router in Next.js 14 has a steeper learning curve than standard React",
      "Harder to debug: build errors can come from the CMS, the API, the framework, or your code",
      "Free CMS tiers have limits (Contentful: 25,000 API calls/month; Sanity: 200k API calls)",
      "Overkill for a portfolio that you as a developer will update yourself",
      "Two-week deadline is very tight for a first Next.js + CMS project",
    ],
    tradeoffs:
      "You gain maximum power and scalability but pay in complexity, setup time, and cognitive overhead. For a portfolio with no dynamic data requirements and an intermediate developer who is already comfortable with React, this stack introduces new problems (CMS schema design, Next.js routing paradigms, environment variables, webhook pipelines) that have nothing to do with showcasing your work. Save this architecture for a future project where the CMS genuinely pays off.",
  },
];

// ─── Comparison Table ─────────────────────────────────────────────────────────

export interface ComparisonRow {
  criterion: string
  description: string
  icon: string
  optionA: { score: number; label: string; note: string }
  optionB: { score: number; label: string; note: string }
  optionC: { score: number; label: string; note: string }
}

// Score: 1 (worst) → 5 (best) relative to the criterion
export const comparisonRows: ComparisonRow[] = [
  {
    criterion: "Learning Curve",
    description: "How much new knowledge is required to start building",
    icon: "📈",
    optionA: { score: 5, label: "None", note: "You already know HTML/CSS/JS — start immediately" },
    optionB: { score: 5, label: "Minimal", note: "You already know React; Tailwind takes ~1 hour to learn" },
    optionC: { score: 2, label: "Steep", note: "App Router, CMS schema design, and SSG patterns are new" },
  },
  {
    criterion: "Development Speed",
    description: "How quickly you can go from zero to a finished, deployed site",
    icon: "⚡",
    optionA: { score: 4, label: "Fast", note: "No setup; slow later as HTML grows repetitive" },
    optionB: { score: 5, label: "Fastest", note: "Hot reload + components + Tailwind = very productive" },
    optionC: { score: 2, label: "Slow", note: "CMS setup + Next.js config adds days before coding the UI" },
  },
  {
    criterion: "Ease of Maintenance",
    description: "How easy it is to add/edit content or fix bugs after launch",
    icon: "🔧",
    optionA: { score: 2, label: "Tedious", note: "Manual HTML editing for every new project or cert" },
    optionB: { score: 5, label: "Easy", note: "Edit a JS array; component updates automatically" },
    optionC: { score: 4, label: "Very Easy*", note: "CMS UI is convenient, but schema changes are risky" },
  },
  {
    criterion: "Performance",
    description: "Core Web Vitals, load time, and Lighthouse score",
    icon: "🏎️",
    optionA: { score: 5, label: "Excellent", note: "Zero framework overhead; pure HTML loads instantly" },
    optionB: { score: 4, label: "Very Good", note: "Vite tree-shaking keeps bundle small; slight React overhead" },
    optionC: { score: 4, label: "Very Good", note: "SSG + Next Image optimisation; image-heavy pages load fast" },
  },
  {
    criterion: "Scalability",
    description: "How well the stack handles growing content, features, and traffic",
    icon: "📦",
    optionA: { score: 1, label: "Poor", note: "Adding a blog or filter requires a near-rewrite" },
    optionB: { score: 4, label: "Good", note: "Components scale well; migrate to Next.js later if needed" },
    optionC: { score: 5, label: "Excellent", note: "CMS + SSG scales to hundreds of pages with no code change" },
  },
  {
    criterion: "Portfolio Presentation",
    description: "How impressive and professional the stack looks to employers",
    icon: "🎨",
    optionA: { score: 2, label: "Basic", note: "Shows HTML/CSS skills but not modern framework experience" },
    optionB: { score: 5, label: "Excellent", note: "React + Vite + Tailwind is exactly what employers expect" },
    optionC: { score: 5, label: "Impressive", note: "Shows full-stack awareness; can backfire if not implemented cleanly" },
  },
  {
    criterion: "Cost",
    description: "Monthly and ongoing financial cost",
    icon: "💰",
    optionA: { score: 5, label: "Free", note: "GitHub Pages is completely free forever" },
    optionB: { score: 5, label: "Free", note: "Vercel/Netlify free tier covers personal portfolio traffic" },
    optionC: { score: 4, label: "Free*", note: "Free tiers on CMS + Vercel; watch API call limits" },
  },
];

// ─── Pressure Test ────────────────────────────────────────────────────────────

export interface PressureTestItem {
  question: string
  icon: string
  answers: {
    optionA: { verdict: "pass" | "warn" | "fail"; text: string }
    optionB: { verdict: "pass" | "warn" | "fail"; text: string }
    optionC: { verdict: "pass" | "warn" | "fail"; text: string }
  }
}

export const pressureTests: PressureTestItem[] = [
  {
    question: "What breaks if I choose the simplest option (A)?",
    icon: "🔨",
    answers: {
      optionA: {
        verdict: "warn",
        text: "Adding your 10th project means copying and pasting a card's HTML block manually. One misplaced </div> breaks the layout silently — no error in the terminal, just a broken page you discover visually. A filter-by-technology feature requires writing your own DOM filtering logic from scratch. The certificate gallery needs a third-party lightbox linked via CDN, which you cannot control or update easily. As content grows, the single HTML file becomes hundreds of lines of nearly identical markup.",
      },
      optionB: { verdict: "pass", text: "N/A — this is not Option B." },
      optionC: { verdict: "pass", text: "N/A — this is not Option C." },
    },
  },
  {
    question: "What extra maintenance comes with the most powerful option (C)?",
    icon: "⚙️",
    answers: {
      optionA: { verdict: "pass", text: "N/A — this is not Option A." },
      optionB: { verdict: "pass", text: "N/A — this is not Option B." },
      optionC: {
        verdict: "warn",
        text: "You must maintain two systems: your codebase and your CMS. If Contentful changes its free-tier limits or API version, your site's build pipeline breaks until you update the SDK. Next.js releases major versions frequently — the App Router in v14 already broke many v13 tutorials. Every content model change in the CMS requires a matching TypeScript interface update in your code. You also need to keep Vercel's environment variables in sync with CMS API keys. Each of these is manageable alone but adds cognitive overhead you don't need for a solo portfolio.",
      },
    },
  },
  {
    question: "Can I realistically finish it within two weeks?",
    icon: "⏱️",
    answers: {
      optionA: {
        verdict: "pass",
        text: "Yes — comfortably. A Vanilla JS portfolio with all your sections, a working lightbox, and live on GitHub Pages can be built in 3–5 days of focused work. You have a full week of buffer for polish and content gathering (screenshots, descriptions, certificate images).",
      },
      optionB: {
        verdict: "pass",
        text: "Yes — realistically. Day 1: scaffold, configure Tailwind. Days 2–5: build all section components and data arrays. Days 6–8: gallery, contact form, responsive polish. Days 9–10: deploy to Vercel, cross-browser testing. Days 11–14: content entry and fine-tuning. Tight but very achievable given your existing React knowledge.",
      },
      optionC: {
        verdict: "fail",
        text: "Risky. Setting up Next.js App Router, creating a Contentful account, designing content schemas, writing TypeScript types for CMS responses, and configuring webhooks takes 4–6 days before you write a single line of UI code. That leaves 8–10 days for the entire visual implementation — possible, but any unexpected error (a Next.js build quirk, a CMS API limit, a Vercel env variable issue) can cost a full day. Not recommended under a two-week deadline.",
      },
    },
  },
  {
    question: "Does it display my work effectively?",
    icon: "🖼️",
    answers: {
      optionA: {
        verdict: "warn",
        text: "Adequately. You can display images, links, and text. However, a polished lightbox gallery requires a CDN-loaded library, GitHub API calls require hand-written fetch() logic, and embedded iframes need manual sizing. The result is functional but can feel rough without significant CSS effort.",
      },
      optionB: {
        verdict: "pass",
        text: "Excellently. React components make it trivial to build a filterable project grid, a modal lightbox (via yet-another-react-lightbox), live GitHub stats (via a client-side fetch to the GitHub API), and smooth transitions with Tailwind's transition utilities. All seven of your portfolio sections render cleanly as dedicated components.",
      },
      optionC: {
        verdict: "pass",
        text: "Excellently — and with better images. Next.js's <Image /> component automatically converts your screenshots to WebP and serves the correct size per viewport. SSG means each project has a dedicated SEO-optimised page at /projects/project-name. However, this level of optimisation is genuinely beyond what a portfolio visitor notices.",
      },
    },
  },
];

// ─── Recommendation ───────────────────────────────────────────────────────────

export const recommendation = {
  pick: "Option B — React + Vite + Tailwind CSS",
  icon: "⚛️",
  accentColor: "bg-violet-500",
  accentLight: "bg-violet-50",
  accentBorder: "border-violet-400",
  accentText: "text-violet-700",
  reasons: [
    {
      title: "Zero additional learning required",
      body: "You already know React. Tailwind CSS has a one-hour learning curve. Vite is transparent — it works out of the box. You can spend 100% of your two weeks building, not learning a new tool.",
    },
    {
      title: "Component reuse solves your biggest pain point",
      body: "Your portfolio has seven sections, a project gallery, and a certificate gallery. In Vanilla JS, each card is copy-pasted HTML. In React, one <ProjectCard> component renders all projects from a data array. Add a new project? Add one object. Change the card layout? Edit one file.",
    },
    {
      title: "It is 100% static — no backend, no server, no cost",
      body: "The output of `npm run build` is a folder of plain HTML, CSS, and JS files. Vercel or Netlify hosts this for free, includes a global CDN, and auto-deploys on every git push. You get professional infrastructure at zero cost.",
    },
    {
      title: "Represents your actual skill level accurately",
      body: "React + Vite + Tailwind is exactly what intermediate front-end developers are expected to know in 2024–2025. A recruiter opening your portfolio source on GitHub will see professional, component-driven code — not copy-pasted markup or a config-heavy framework you barely understand.",
    },
    {
      title: "Grows with you without a rewrite",
      body: "Want to add a project filter later? One useState hook. Dark mode? One Tailwind class toggle. A blog? Migrate to Next.js and bring your components with you — they require almost no changes.",
    },
  ],
};

// ─── First-Person Rationale ───────────────────────────────────────────────────

export const rationale = {
  title: "My Stack Rationale",
  subtitle: "First-person statement for assignment submission",
  paragraphs: [
    {
      heading: "The stack I chose",
      body: "I chose React with Vite as the build tool, Tailwind CSS for styling, and Vercel as the hosting platform. This stack produces a fully static site — the final output is plain HTML, CSS, and JavaScript files — so no backend server or database is required. I will use React Router v6 for client-side navigation between sections, and store all portfolio content (projects, certifications, skills) in plain JavaScript data files that components consume via mapping.",
    },
    {
      heading: "The two alternatives I considered",
      body: "I evaluated two alternatives: plain HTML, CSS, and Vanilla JavaScript hosted on GitHub Pages (Option A), and Next.js with Tailwind CSS paired with a headless CMS like Contentful or Sanity.io, deployed on Vercel (Option C).",
    },
    {
      heading: "Why I did not choose Option A (Vanilla JS)",
      body: "Option A is the fastest to start but the slowest to maintain. My portfolio requires seven content sections, a project gallery with screenshots and descriptions, and a certificate gallery — all of which involve repeating similar card structures. In Vanilla JS, each card must be hand-written in HTML or dynamically injected via verbose DOM manipulation. There is no built-in component system, so a change to the card layout must be made in every instance. Given that I already know React and the two-week deadline includes a content-entry phase, the maintenance cost of Vanilla JS is not justified by its simplicity.",
    },
    {
      heading: "Why I did not choose Option C (Next.js + Headless CMS)",
      body: "Option C is architecturally superior for a content-heavy site that is updated frequently by non-developers. However, for a solo developer portfolio where I control both the code and the content, a CMS introduces a second system to design, configure, and maintain without a meaningful payoff. The Next.js App Router introduced in v13/v14 represents a new programming model — Server Components, the app/ directory structure, async page components — that differs enough from standard React to require dedicated learning time. A two-week deadline with this stack is risky: CMS schema design, TypeScript type generation, API key management, and Next.js build configuration can consume several days before a single UI element is visible. I will revisit this architecture for a future project where the CMS genuinely earns its complexity.",
    },
    {
      heading: "Can I realistically maintain the chosen stack?",
      body: "Yes. React + Vite + Tailwind has excellent long-term stability. Vite follows semantic versioning and is rarely a source of breaking changes. Tailwind CSS upgrades are optional — a v3 project continues to work indefinitely. Vercel's free tier has no time limit for personal projects. To add a new project to the portfolio, I edit one data file and push to GitHub; Vercel auto-deploys within 30 seconds. The stack requires no server management, no database backups, and no CMS subscription monitoring.",
    },
    {
      heading: "Do I need a backend at this stage?",
      body: "No. All of my portfolio's content is static: text, images, links, and embedded iframes. The only feature that could justify a backend is the contact form, and that is fully handled by EmailJS or Formspree on their free tiers — both are client-side integrations that require no server code. GitHub repository data can be fetched directly from GitHub's public API (api.github.com) from the browser without authentication for read-only public repository information. If I add a blog, a project view counter, or user authentication in the future, I will consider a lightweight backend at that point — possibly a Vercel Serverless Function, which is already included in my chosen hosting platform.",
    },
  ],
};
