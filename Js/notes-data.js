var NOTES_DATA = {
  "web": {
    "title": "Web Development Notes",
    "chapters": [
      {
        "title": "HTML Basics",
        "body": "WEB DEVELOPMENT FUNDAMENTALS • WORKBOOK Complete HTML5 Reference & Practice Guide Detailed conceptual explanations, syntax structures, and hands-on coding exercises after every module. Topic 1: HTML Document Structure & Anatomy HyperText Markup Language (HTML) is the foundational language used to structure content on the web. Every HTML document consists of nested elements defined by opening and closing tags (e.g., <p>Content</p>), along with self-closing void elements such as <br>, <hr>, and <img>. A valid HTML5 document always begins with a document type declaration followed by the root element, which splits into metadata (<head>) and visible page content (<body>). <!DOCTYPE html> <html lang=\"en\"> <head> <meta charset=\"UTF-8\"> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> <title>My First Web Page</title> </head> <body> <h1>Welcome to HTML5</h1> <p>This paragraph is rendered inside the browser viewport.</p> </body> </html> Component Role & Purpose <!DOCTYPE html> Instructs the web browser to render the document in standard HTML5 mode. <html lang=\"en\"> The root wrapper element; the lang attribute declares the primary language for accessibility and search engines. <head> Contains machine-readable metadata, character encoding, page title, and linked stylesheets. <body> Holds all visible content rendered to the user, including text, media, links, and..."
      },
      {
        "title": "CSS Styling",
        "body": "Every form control should be paired with a <label> whose for attribute matches the input's id. <form action=\"/register\" method=\"POST\"> <label for=\"user-email\">Email Address:</label> <input type=\"email\" id=\"user-email\" name=\"email\" required placeholder=\"you@example.com\"> <label for=\"role\">Role:</label> <select id=\"role\" name=\"role\"> <option value=\"student\">Student</option> <option value=\"developer\">Developer</option> </select> <button type=\"submit\">Create Account</button> </form> PRACTICE EXERCISE 5: INTERACTIVE FORM CONTROLS 1. What is the diﬀerence between the id attribute and the name attribute on an <input> element? Write a login form using method=\"POST\" containing a required username field, a password field, and a submit button: Topic 6: Semantic HTML5 Layout Elements Semantic elements clearly describe their meaning to both the browser and the developer, replacing generic <div> soup with meaningful landmarks. Complete HTML5 Reference & Practice Guide Page 5 of 6 Semantic Tag Intended Structural Purpose <header> Introductory content or navigational aids for a page or section. <nav> Major navigation block containing primary site or page links. <main> The dominant, unique central content of the document (only one visible per page). <article> Self-contained, independently distributable composition (blog post, news card, forum comment). <section> Thematic grouping of content,..."
      },
      {
        "title": "JavaScript",
        "body": "An element has width: 200px, padding: 20px, and border: 5px solid black. Calculate its total rendered width under content-box vs. border-box. Write a CSS rule for class .alert-box with border-box sizing, 15px padding on all sides, a 4px solid left border in #4f46e5, and 20px bottom margin: Complete CSS3 Reference & Practice Guide Page 3 of 10 Topic 4: Typography, Colors & Backgrounds Readable web typography relies on deliberate hierarchy, line height, and contrast. Always specify a fallback font stack ending in a generic family (sans-serif, serif, or monospace). body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 1rem; line-height: 1.6; color: #1e293b; background-color: #f8fafc; } Color Format Syntax Example & Use Case Hexadecimal #4f46e5 (Compact 6-digit RGB hex code for solid brand colors) RGBA rgba(79, 70, 229, 0.15) (RGB with alpha transparency from 0 to 1) HSL / HSLA hsl(243, 75%, 59%) (Hue, Saturation, Lightness — intuitive for creating color shades) PRACTICE EXERCISE 4: STYLING TEXT & SURFACES 1. Why is a unitless line-height (such as 1.5) preferred over a fixed pixel value (such as 24px)? Write a CSS rule for .subtitle that sets uppercase text, 0.08em letter spacing, bold font weight, and semi-transparent dark slate text using rgba(): Topic 5: Flexbox (1-Dimensional Layouts) Flexbox distributes space and aligns items along a single axis..."
      },
      {
        "title": "Real Project",
        "body": "Timing Functions: ease (natural acceleration/deceleration), linear (constant speed), ease-in-out, and custom cubic-bezier() curves. animation Shorthand: Combines name, duration, timing function, delay, iteration count (infinite), and direction (alternate). PRACTICE EXERCISE 8: MOTION & INTERACTIVITY 1. Why is animating transform: translateX(50px) better for browser performance than animating margin-left: 50px? Write a @keyframes rule named fadeIn that transitions opacity from 0 to 1, and apply it to .modal over 0.4s: Complete CSS3 Reference & Practice Guide Page 8 of 10 Topic 9: CSS Variables (Custom Properties) & Calc() CSS Custom Properties store reusable values (colors, spacing scales, font sizes) directly in CSS. Unlike preprocessor variables, CSS variables live in the DOM, cascade naturally, and can be updated dynamically for dark mode or responsive themes. :root { --brand-primary: #4338ca; --surface-bg: #ffffff; --text-main: #1e293b; --spacing-unit: 8px; } .panel { background-color: var(--surface-bg); color: var(--text-main); padding: calc(var(--spacing-unit) * 3); border-top: 3px solid var(--brand-primary); } The calc() function performs real-time mathematical calculations mixing diﬀerent units— such as width: calc(100% - 260px); for a fluid content area beside a fixed sidebar. PRACTICE EXERCISE 9: DESIGN TOKENS & DYNAMIC MATH 1. What is the purpose of declaring custom..."
      },
      {
        "title": "Hosting & Portfolio",
        "body": "PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()? Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge, or gather arguments. const profile = { username: \"dev_k\", role: \"mentor\", level: 4 }; const { username, role } = profile; const updatedProfile = { ...profile, level: 5 }; function sumAll(...numbers) { return numbers.reduce((acc, n) => acc + n, 0); } PRACTICE EXERCISE 3: DESTRUCTURING & SPREAD 1. Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from const colors = [\"red\", \"green\", \"blue\"];: Topic 4: Asynchronous JavaScript, Promises & Async/Await JavaScript executes code on a single thread coordinated by the Event Loop, microtask queue, and macrotask queue. Promises represent eventual completion or failure of asynchronous operations, and async/await provides clean sequential syntax. async function loadConfig(url) { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP ${response.status}`); } return await..."
      }
    ],
    "tips": [
      "Practice Web Development concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "ai": {
    "title": "AI Tools & ChatGPT Notes",
    "chapters": [
      {
        "title": "AI Basics",
        "body": "CODELEVEL NOTES • ARTIFICIAL INTELLIGENCE & LLMS Complete AI Notes & Practice Guide Machine learning paradigms, neural networks, transformers, prompt engineering, RAG pipelines, and practice exercises. Topic 1: AI, Machine Learning & Deep Learning Hierarchy Artificial Intelligence (AI) encompasses systems capable of performing tasks requiring human-like reasoning. Machine Learning (ML) learns statistical patterns from data without explicit rule programming, while Deep Learning (DL) uses multi-layer artificial neural networks to learn hierarchical representations. Learning Paradigm Training Data & Use Cases Supervised Learning Trained on labeled input-output pairs (classification, regression, spam detection). Unsupervised Learning Discovers hidden structure in unlabeled data (clustering, dimensionality reduction, anomaly detection). Reinforcement Learning An agent learns optimal policies by interacting with an environment and maximizing reward signals."
      },
      {
        "title": "ChatGPT Prompts",
        "body": "PRACTICE EXERCISE 1: ML PARADIGMS & GENERALIZATION 1. What is the diﬀerence between overfitting and underfitting in a trained ML model? Classify each task as Supervised, Unsupervised, or Reinforcement Learning: (a) Grouping shoppers by purchase behavior, (b) Predicting house prices from square footage: Topic 2: Large Language Models (LLMs), Tokens & Transformers Modern generative AI relies on the Transformer architecture and its self-attention mechanism, which weighs relationships between all tokens in a sequence simultaneously. Text is split into subword units called tokens, and models predict the probability distribution of the next token autoregressively. CodeLevel AI Notes & Practice Guide Page 1 of 2 Context Window: Maximum number of input + output tokens a model can attend to in a single pass. Temperature: Controls sampling randomness (low values near 0.0–0.2 yield deterministic factual outputs; higher values increase creativity)."
      },
      {
        "title": "AI for Content",
        "body": "PRACTICE EXERCISE 2: LLM MECHANICS 1. Why does setting temperature = 0 make sense when extracting structured JSON from an LLM? Explain why LLMs can produce plausible-sounding false statements (hallucinations) when asked about private or post-cutoﬀ facts: Topic 3: Prompt Engineering & Retrieval-Augmented Generation (RAG) Prompt Engineering guides model reasoning via clear system instructions, constraints, few- shot examples, and chain-of-thought decomposition. To ground responses in private or up- to-date knowledge without retraining weights, RAG retrieves relevant document chunks via vector embeddings and injects them into the prompt context. System: You are a precise code reviewer. Return JSON only with keys \"issues\" and \"severity\"."
      },
      {
        "title": "AI for Business",
        "body": "Context: [Retrieved company style guide chunk] User: Review the following pull request snippet... PRACTICE EXERCISE 3: PROMPTING & RAG ARCHITECTURE 1. Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2 Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Earning with AI",
        "body": "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2 Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2 Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice AI Tools & ChatGPT concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "javascript": {
    "title": "JavaScript Notes",
    "chapters": [
      {
        "title": "JS Basics",
        "body": "CODELEVEL NOTES • MODERN JAVASCRIPT (ES6+) Complete JavaScript Notes & Practice Guide Variables, scopes, closures, array methods, asynchronous promises/async-await, and exercises after every topic. Topic 1: Variables, Types, Equality & Scope Modern JavaScript uses const (block-scoped, non-reassignable binding) by default and let (block-scoped, reassignable) when values must change. Avoid var due to function scoping and hoisting quirks. Always prefer strict equality (=== and !==) over loose equality (==) to prevent unexpected type coercion. const appName = \"CodeLevel\"; let activeUsers = 120; activeUsers += 15; console.log(5 === \"5\"); // false (strict check) console.log(typeof null); // \"object\" (historical JS quirk) Primitive / Special Type Key Characteristics number / bigint 64-bit IEEE 754 numbers; bigint handles arbitrary-size integers with an n suﬃx. string / boolean / symbol Text (template literals use backticks with ${expr}), logical booleans, and unique keys. undefined vs. null undefined means uninitialized/missing; null is an explicit empty value. PRACTICE EXERCISE 1: VARIABLES & STRICT EQUALITY 1. Why does mutating a property on an object declared with const user = { name: \"Ali\" }; succeed without throwing an error?"
      },
      {
        "title": "Functions & Arrays",
        "body": "Write a template literal expression that prints \"Score: 88%\" using variables const label = \"Score\"; and const pct = 88;: CodeLevel JavaScript Notes & Practice Guide Page 1 of 4 Topic 2: Functions, Closures & Array Methods Functions are first-class citizens in JavaScript. A closure occurs when a function remembers variables from its lexical scope even after the outer function has finished executing. const prices = [100, 250, 400]; const discounted = prices.map((price) => price * 0.9); const expensive = prices.filter((price) => price >= 200); const total = prices.reduce((sum, price) => sum + price, 0); function createCounter() { let count = 0; return () => ++count; } map(): Transforms every element into a new array of equal length. filter(): Returns a new array containing only elements that pass a predicate test. reduce(): Accumulates array elements into a single value (number, object, or array). PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()? Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge,..."
      },
      {
        "title": "DOM & Events",
        "body": "Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from const colors = [\"red\", \"green\", \"blue\"];: Topic 4: Asynchronous JavaScript, Promises & Async/Await JavaScript executes code on a single thread coordinated by the Event Loop, microtask queue, and macrotask queue. Promises represent eventual completion or failure of asynchronous operations, and async/await provides clean sequential syntax. async function loadConfig(url) { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP ${response.status}`); } return await response.json(); } catch (error) { console.error(\"Failed to load config:\", error.message); return null; } } CodeLevel JavaScript Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: PROMISES & ASYNC/AWAIT 1. What are the three possible states of a JavaScript Promise? Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Async & APIs",
        "body": "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Mini Projects",
        "body": "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      }
    ],
    "tips": [
      "Practice JavaScript concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "geo": {
    "title": "GEO (AI Search) Notes",
    "chapters": [
      {
        "title": "GEO Basics",
        "body": "CODELEVEL NOTES • GENERATIVE ENGINE OPTIMIZATION (GEO) Complete GEO Notes & Practice Guide Optimizing content for AI search engines, LLM citations, entity authority, verifiable statistics, and exercises. Topic 1: What Is Generative Engine Optimization (GEO)? Generative Engine Optimization (GEO) is the discipline of structuring and publishing authoritative content so generative AI engines (such as AI Overviews, ChatGPT Search, Perplexity, and Copilot) retrieve, synthesize, and cite your brand inside synthesized answers. GEO Output Surface SEO competes for ranked links; GEO competes for inline citations and brand mentions inside synthesized paragraphs. Retrieval Mechanism GEO relies on semantic vector similarity, RAG chunking, and verifiable factual density rather than keyword repetition. Trust Signals Original benchmarks, named experts, primary citations, and clear entity relationships drive AI attribution."
      },
      {
        "title": "How AI Finds Sources",
        "body": "PRACTICE EXERCISE 1: AI SEARCH RETRIEVAL 1. Why does keyword stuﬃng hurt visibility in generative AI search engines compared to clear factual statements? List three content signals that increase the likelihood of an LLM citing your article as a source: Topic 2: Citation-Worthy Content & Self-Contained Chunks AI retrieval pipelines split webpages into passages (chunks). Sections written as clear, self- contained claims supported by concrete numbers, authoritative quotes, and explicit definitions are far more likely to be quoted accurately. CodeLevel GEO Notes & Practice Guide Page 1 of 2 Fact & Statistic Density: Replace vague claims (\"pages load much faster\") with verifiable metrics and methodology. Entity Clarity: State full product, standard, and organization names explicitly so embeddings map relationships unambiguously."
      },
      {
        "title": "Content for AI",
        "body": "PRACTICE EXERCISE 2: REWRITING FOR AI CITATIONS 1. Why is a self-contained paragraph better for RAG retrieval than a paragraph relying heavily on pronouns like \"it\" or \"this tool\"? Rewrite this vague sentence into a high-trust, citation-ready GEO statement: \"Our database tool makes queries super fast for big apps.\" Topic 3: Technical AI Crawler Access & Brand Co-Occurrence Ensure AI search crawlers can access public documentation without heavy client-side JavaScript rendering blocks. Build oﬀ-site entity co-occurrence by earning mentions alongside core category terms on trusted industry publications, GitHub repositories, and community discussions. PRACTICE EXERCISE 3: GEO AUDIT CHECKLIST 1. How does server-side rendering (SSR) or static HTML improve visibility for both traditional crawlers and AI retrieval bots?"
      },
      {
        "title": "Brand & Citations",
        "body": "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2 Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2 Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "GEO Project",
        "body": "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2 Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2 Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice GEO (AI Search) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "freelance": {
    "title": "Freelancing Notes",
    "chapters": [
      {
        "title": "Freelancing Basics",
        "body": "CODELEVEL NOTES • INDEPENDENT CONSULTING & FREELANCING Complete Freelancing Notes & Practice Guide Niche positioning, winning proposals, value-based pricing, scope management, client communication, and exercises. Topic 1: Niche Positioning & Proof-of-Work Portfolios Generalists compete on price, whereas specialists compete on outcomes. Define a focused Service Niche (e.g., \"Next.js & Tailwind landing pages for SaaS startups\") backed by 3–4 deep case studies showing the problem, technical solution, and measurable result. Profile Headline Formula: [Role / Skill] helping [Target Client] achieve [Specific Outcome]. Case Study Structure: Context → Bottleneck → Execution → Quantified Result (speed, conversions, hours saved). PRACTICE EXERCISE 1: POSITIONING & OFFER DESIGN 1."
      },
      {
        "title": "Profile & Gig",
        "body": "Why does specializing in a specific client industry or tech stack allow higher rates than oﬀering \"all web services\"? Write a clear 1-line freelance profile headline tailored to your strongest technical skill: Topic 2: Writing High-Converting Client Proposals Clients rarely read generic copy-paste templates. Strong proposals open by addressing the client's exact problem in the first two lines, demonstrate relevant proof, outline a clear execution plan, and close with a low-friction question. Proposal Section Purpose & Best Practice 1. Problem Hook Mirror the client's goal or pain point immediately (skip \"Dear Sir, I have 5 years experience\"). CodeLevel Freelancing Notes & Practice Guide Page 1 of 2 Proposal Section Purpose & Best Practice 2."
      },
      {
        "title": "Finding Clients",
        "body": "Relevant Proof Share 1–2 directly matching links or outcomes from similar past projects. Action Roadmap Break delivery into 2–3 clear milestones with realistic turnaround timelines. Next-Step CTA Ask a specific diagnostic question to invite a reply or 10-minute discovery call. PRACTICE EXERCISE 2: PROPOSAL DRAFTING 1. What is the biggest mistake freelancers make in the opening two sentences of a cover letter? Draft a 4-sentence opening hook and milestone outline for a client needing a slow WordPress site migrated to static HTML/Tailwind: Topic 3: Pricing Models & Scope Creep Protection Choose pricing models aligned with project clarity: Hourly (for ongoing maintenance or open- ended debugging), Fixed-Milestone (for well-defined deliverables with upfront deposit), and Retainers (predictable monthly recurring support)."
      },
      {
        "title": "Delivering Work",
        "body": "Preventing Scope Creep: Document exact deliverables, revision limits (e.g., 2 rounds), and out-of-scope change-order rates in a written Statement of Work (SOW) before starting. PRACTICE EXERCISE 3: PRICING & SCOPE BOUNDARIES 1. How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2 How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Growing Income",
        "body": "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2 How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2 How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice Freelancing concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "graphic": {
    "title": "Graphic Designing Notes",
    "chapters": [
      {
        "title": "Design Basics",
        "body": "CODELEVEL NOTES • VISUAL COMMUNICATION & GRAPHIC DESIGN Complete Graphic Design Notes & Practice Guide Visual hierarchy, typography pairing, color theory, grid alignment, raster vs. vector formats, and design exercises. Topic 1: Core Principles (CRAP & Visual Hierarchy) Strong graphic communication guides the viewer's eye deliberately through Contrast (size, weight, color diﬀerences), Repetition (consistent styles and motifs), Alignment (invisible grid axes), and Proximity (grouping related elements while using generous negative space). PRACTICE EXERCISE 1: LAYOUT & HIERARCHY CRITIQUE 1. How does Proximity help a reader scan a poster or UI card faster without adding borders around every item? Rank the visual hierarchy order (1st to 4th) for an event poster containing: Venue Address, Event Title, Date/Time, and Sponsor Logos: Topic 2: Typography, Kerning, Tracking & Leading Typography shapes tone and legibility. Pair a distinctive display or serif headline typeface with a clean neutral sans-serif body font (limit layouts to 2 font families)."
      },
      {
        "title": "Photoshop",
        "body": "Kerning: Adjusting spacing between specific pairs of letters (e.g., AV or To). Tracking: Uniform letter-spacing across an entire word or uppercase label. Leading (Line Height): Vertical baseline-to-baseline spacing—typically 1.4× to 1.6× font size for body paragraphs. PRACTICE EXERCISE 2: TYPOGRAPHIC CRAFT 1. State the diﬀerence between kerning and tracking. CodeLevel Graphic Design Notes & Practice Guide Page 1 of 2 2."
      },
      {
        "title": "Illustrator",
        "body": "Specify a balanced type scale (font size, weight, and leading) for a magazine article headline, subhead, and body text: Topic 3: Color Theory, Contrast & File Formats (Raster vs. Vector) Apply the 60-30-10 rule (60% dominant neutral background, 30% secondary structural surface, 10% high-contrast accent) and maintain WCAG AA contrast (at least 4.5:1 for body text). Format Category Color Mode, Resolution & Best Use Vector (SVG, AI, EPS, PDF) Mathematical paths scaling infinitely without pixelation—mandatory for logos, icons, and illustrations. Raster (PNG, JPG, WEBP, PSD) Pixel grids; use RGB at 72–144 PPI for screens and CMYK at 300 DPI with 3mm bleed for print. PRACTICE EXERCISE 3: COLOR & PRODUCTION SPECS 1. Why must a brand logo always be delivered in a vector format (SVG / PDF) rather than a 72 DPI JPEG?"
      },
      {
        "title": "Logo & Branding",
        "body": "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2 Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2 Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Client Projects",
        "body": "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2 Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2 Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice Graphic Designing concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "typescript": {
    "title": "TypeScript Notes",
    "chapters": [
      {
        "title": "Types Basics",
        "body": "CODELEVEL NOTES • STATIC TYPING FOR JAVASCRIPT Complete TypeScript Notes & Practice Guide Type annotations, interfaces vs. type aliases, union narrowing, generics, utility types, and practice exercises. Topic 1: Type Annotations, Inference & Special Types TypeScript is a statically typed superset of JavaScript that compiles down to plain JavaScript while catching type mismatches at build time. TypeScript automatically infers types from initializers, so explicit annotations are primarily needed on function parameters, empty variables, and complex objects. let courseTitle: string = \"TypeScript Essentials\"; let maxStudents = 50; // inferred as number const tags: string[] = [\"types\", \"generics\"]; function formatPrice(amount: number, currency: string = \"USD\"): string { return `${currency} ${amount.toFixed(2)}`; } Special Type Safety & Behavior unknown Type-safe counterpart to any; requires type narrowing before accessing properties or calling methods. any Disables type checking completely; avoid in production code. void / never void means a function returns no value; never represents unreachable code (e.g., always throws)."
      },
      {
        "title": "Interfaces",
        "body": "PRACTICE EXERCISE 1: STATIC TYPES & SAFETY 1. Why is unknown safer than any when handling parsed JSON from an external API? Write a typed function isEligible(age: number, hasTicket: boolean): boolean that returns true if age is at least 18 and hasTicket is true: CodeLevel TypeScript Notes & Practice Guide Page 1 of 3 Topic 2: Interfaces, Type Aliases & Structural Typing TypeScript uses structural typing (duck typing): two types are compatible if their shapes match."
      },
      {
        "title": "Functions & Generics",
        "body": "Both interface and type define object contracts, with interface supporting declaration merging and type supporting unions, tuples, and mapped types. interface User { readonly id: number; name: string; email?: string; // optional property } type Role = \"admin\" | \"editor\" | \"viewer\"; PRACTICE EXERCISE 2: OBJECT CONTRACTS 1. What happens if you try to reassign user.id = 99 when id is marked readonly? Define an interface Product with id (number), title (string), and optional discount (number): Topic 3: Union Types, Discriminated Unions & Type Narrowing Union types (A | B) allow a value to be one of several types."
      },
      {
        "title": "Classes",
        "body": "TypeScript narrows unions through typeof, instanceof, the in operator, or a shared literal discriminant field. type ApiResult = | { status: \"success\"; data: string[] } | { status: \"error\"; message: string }; function renderResult(res: ApiResult): string { if (res.status === \"success\") { return `Loaded ${res.data.length} items`; } return `Error: ${res.message}`; } CodeLevel TypeScript Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: TYPE NARROWING 1. How does a shared literal property like status: \"success\" | \"error\" help TypeScript narrow a union inside an if block? Write a function printId(id: string | number) that converts strings to uppercase and doubles numbers: Topic 4: Generics & Built-In Utility Types Generics (<T>) create reusable, type-safe components and functions that preserve caller types instead of falling back to any."
      },
      {
        "title": "TS Project",
        "body": "Built-in utility types transform existing types cleanly. function wrapInArray<T>(value: T): T[] { return [value]; } type UserDraft = Partial<User>; type PublicUser = Omit<User, \"email\">; type UserSummary = Pick<User, \"id\" | \"name\">; PRACTICE EXERCISE 4: GENERICS & UTILITIES 1. Explain what Partial<T> and Record<string, number> represent. Write a generic function firstElement<T>(items: T[]): T | undefined: CodeLevel TypeScript Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice TypeScript concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "tailwind": {
    "title": "Tailwind CSS Notes",
    "chapters": [
      {
        "title": "Tailwind Setup",
        "body": "CODELEVEL NOTES • UTILITY-FIRST STYLING Complete Tailwind CSS Notes & Practice Guide Utility classes, spacing & color scales, Flexbox & Grid utilities, responsive prefixes, state variants, and practice exercises. Topic 1: Utility-First Philosophy & Spacing / Color Scales Tailwind CSS provides low-level single-purpose utility classes directly in HTML markup instead of writing custom CSS rules. Every spacing utility follows a consistent 0.25rem (4px) multiplier scale—so p-4 equals 1rem (16px) and mt-6 equals 1.5rem (24px). <div class=\"max-w-md mx-auto p-6 bg-white border border-slate-200 rounded-lg\"> <h2 class=\"text-xl font-bold text-slate-900 mb-2\">Utility Card</h2> <p class=\"text-sm text-slate-600 leading-relaxed\">Styled without custom CSS. </p> </div> Utility Prefix CSS Property & Examples p-* / px-* / py-* Padding all sides, horizontal (left/right), or vertical (top/bottom). m-* / mx-auto / -mt-2 Margin spacing, horizontal centering, and negative margins. bg-sky-600 / text-slate- 800 Color palette shades ranging from 50 (lightest) to 950 (darkest)."
      },
      {
        "title": "Spacing & Colors",
        "body": "PRACTICE EXERCISE 1: SPACING & TYPOGRAPHY UTILITIES 1. How many pixels do px-5 and gap-3 represent in Tailwind's default spacing scale? Write a Tailwind-styled <button> with cyan-600 background, white bold text, horizontal padding 4, vertical padding 2, and rounded corners: CodeLevel Tailwind CSS Notes & Practice Guide Page 1 of 3 Topic 2: Flexbox & Grid Layout Utilities Tailwind maps Flexbox and CSS Grid properties directly to intuitive utility classes, pairing cleanly with gap-* for consistent spacing between child items. <nav class=\"flex items-center justify-between px-6 py-4 bg-slate-900 text-white\"> <span class=\"font-bold tracking-wide\">CodeLevel</span> <div class=\"flex items-center gap-6 text-sm\"> <a href=\"#docs\">Docs</a> <a href=\"#labs\">Labs</a> </div> </nav> PRACTICE EXERCISE 2: FLEX & GRID ALIGNMENT 1."
      },
      {
        "title": "Flex & Grid",
        "body": "Which combination of classes centers a child element both horizontally and vertically inside a container? Write a <div> using CSS Grid utilities to display 3 equal columns with a 24px (gap-6) gap: Topic 3: Mobile-First Responsive Breakpoints Tailwind uses a mobile-first breakpoint system. Unprefixed utilities apply to all screen sizes, while prefixed utilities (sm: 640px, md: 768px, lg: 1024px, xl: 1280px) take eﬀect at that minimum width and above. <section class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4\"> <div class=\"p-4 border rounded\">Column 1</div> <div class=\"p-4 border rounded\">Column 2</div> </section> CodeLevel Tailwind CSS Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: RESPONSIVE DESIGN 1."
      },
      {
        "title": "Responsive Design",
        "body": "In text-base md:text-lg lg:text-xl, what font size utility is active on a 800px tablet screen? Write a flex container that stacks vertically on mobile (flex-col) and switches to a horizontal row on md screens and up: Topic 4: State Variants, Dark Mode & Arbitrary Values Interactive states and themes are prefixed directly onto utilities: hover:, focus:, active:, disabled:, group-hover:, and dark:. When one-oﬀ custom values are needed, wrap them in square brackets like w-[340px] or bg-[#0f172a]. <input type=\"email\" class=\"w-full px-3 py-2 border border-slate-300 rounded-md focus:outline- none focus:ring-2 focus:ring-cyan-500\" placeholder=\"you@example.com\"> PRACTICE EXERCISE 4: STATES & CUSTOM VALUES 1."
      },
      {
        "title": "Landing Page",
        "body": "How does the group and group-hover:* pattern allow styling a child element when its parent card is hovered? Write Tailwind classes for a link that is text-cyan-700, turns text-cyan-900 and underlined on hover, and has arbitrary width 220px: CodeLevel Tailwind CSS Notes & Practice Guide Page 3 of 3 Write Tailwind classes for a link that is text-cyan-700, turns text-cyan-900 and underlined on hover, and has arbitrary width 220px: CodeLevel Tailwind CSS Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice Tailwind CSS concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "aeo": {
    "title": "AEO (Answer Engines) Notes",
    "chapters": [
      {
        "title": "AEO Basics",
        "body": "CODELEVEL NOTES • ANSWER ENGINE OPTIMIZATION (AEO) Complete AEO Notes & Practice Guide Direct-answer structuring, featured snippets, voice search optimization, FAQPage schema, and exercises after every module. Topic 1: What Is Answer Engine Optimization (AEO)? Answer Engine Optimization (AEO) structures web content so search engines, voice assistants, and AI answer interfaces can extract concise, authoritative answers directly rather than requiring users to click through multiple blue links."
      },
      {
        "title": "Question Research",
        "body": "AEO Primary Goal SEO ranks pages in search listings; AEO wins Position Zero (Featured Snippets, People Also Ask, and voice responses). Query Pattern SEO targets broad keyword phrases; AEO targets conversational questions (What, How, Why, Compare). Content Format AEO relies on immediate 40–60 word direct definitions, numbered steps, and clean comparison tables."
      },
      {
        "title": "Featured Answers",
        "body": "PRACTICE EXERCISE 1: AEO FUNDAMENTALS 1. Why does AEO emphasize placing a concise 40–55 word answer immediately beneath a question-based <h2>? Rewrite the broad keyword \"sql indexing\" into three conversational AEO target questions: Topic 2: Structuring Content for Featured Snippets & PAA Answer engines extract four main snippet formats: Paragraph Snippets (definitions), Numbered Lists (processes/tutorials), Bulleted Lists (feature roundups), and Tables (specs and pricing comparisons)."
      },
      {
        "title": "Schema & FAQ",
        "body": "CodeLevel AEO Notes & Practice Guide Page 1 of 3 <section> <h2>How Does HTTPS Encrypt Web Traffic?</h2> <p>HTTPS secures browser-to-server communication using TLS encryption, verifying server identity with digital certificates and preventing third parties from reading or tampering with transmitted data.</p> </section> PRACTICE EXERCISE 2: SNIPPET ENGINEERING 1. Which snippet format works best for a query asking \"Steps to deploy a static site on GitHub Pages\"? Write a question heading and an exact 45-word direct-answer paragraph explaining What is CSS Flexbox?: Topic 3: Structured Data (JSON-LD) for Answer Engines JSON-LD Schema Markup explicitly communicates entities, questions, and answers to search engines in machine-readable format inside a <script type=\"application/ld+json\"> block. { \"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{ \"@type\": \"Question\", \"name\": \"What is AEO?\", \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"AEO is the practice of formatting content to deliver direct, verified answers to search and voice engines.\" } }] } CodeLevel AEO Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: ENTITY & FAQ MARKUP 1."
      },
      {
        "title": "AEO Project",
        "body": "Why must every question and answer inside FAQPage JSON-LD also appear visibly on the webpage? Name two other Schema.org types (besides FAQPage) that strengthen AEO visibility for instructional content: CodeLevel AEO Notes & Practice Guide Page 3 of 3 Name two other Schema.org types (besides FAQPage) that strengthen AEO visibility for instructional content: CodeLevel AEO Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice AEO (Answer Engines) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "marketing": {
    "title": "Digital Marketing Notes",
    "chapters": [
      {
        "title": "Marketing Basics",
        "body": "CODELEVEL NOTES • DIGITAL & GROWTH MARKETING Complete Marketing Notes & Practice Guide Value propositions, acquisition funnels, core campaign metrics, conversion optimization, and exercises after every topic. Topic 1: Positioning, ICP & Value Proposition Eﬀective marketing starts with clarity on who the product serves and why they should choose it over alternatives. An Ideal Customer Profile (ICP) defines the target buyer or organization, while a Value Proposition states the concrete outcome and diﬀerentiation delivered. Gain Framing: Highlighting urgent friction removed often drives faster action than listing generic product features. Message-Market Fit: Align landing page headlines, ads, and onboarding copy with the exact words customers use to describe their problem. PRACTICE EXERCISE 1: POSITIONING & MESSAGING 1."
      },
      {
        "title": "Social Media",
        "body": "Why is leading with customer outcomes stronger than listing technical features on a landing page? Draft a one-sentence value proposition for a note-taking app built for busy engineering students: Topic 2: The Marketing Funnel & User Lifecycle Customer journeys move across stages from initial discovery to long-term advocacy: Awareness → Consideration / Interest → Conversion / Acquisition → Retention → Referral. Funnel Stage Primary Goal & Content Format Top of Funnel (ToFu) Reach broad relevant audiences via educational guides, short videos, and search discovery. Middle of Funnel (MoFu) Build trust through comparisons, case studies, webinars, and email sequences. CodeLevel Marketing Notes & Practice Guide Page 1 of 3 Funnel Stage Primary Goal & Content Format Bottom of Funnel (BoFu) Remove risk and drive action with free trials, demos, clear pricing, and social proof. PRACTICE EXERCISE 2: FUNNEL ALIGNMENT 1."
      },
      {
        "title": "Facebook Ads",
        "body": "Match a detailed product comparison page to its funnel stage and explain what call-to- action fits best. Outline a 3-step retention loop to keep new users active during their first 14 days: Topic 3: Core Growth Metrics & Unit Economics Data-driven marketers track campaign eﬃciency and customer value rather than vanity impressions alone. Metric Formula / Meaning CTR (Click-Through Rate) (Clicks ÷ Impressions) × 100% — measures ad or headline relevance. CVR (Conversion Rate) (Conversions ÷ Clicks) × 100% — measures landing page and oﬀer eﬀectiveness. CAC (Customer Acquisition Cost) Total sales & marketing spend divided by new customers acquired in that period. LTV (Lifetime Value) Expected net revenue generated by a customer over their full relationship with the business."
      },
      {
        "title": "SEO Basics",
        "body": "PRACTICE EXERCISE 3: CAMPAIGN MATH & DIAGNOSTICS 1. A campaign gets 20,000 impressions, 600 clicks, and 30 signups. CodeLevel Marketing Notes & Practice Guide Page 2 of 3 2. If an ad has a high CTR (5%) but a very low landing page CVR (0.4%), where is the bottleneck? Topic 4: Conversion Rate Optimization (CRO) & Testing CRO systematically increases the percentage of visitors who complete a desired action without necessarily increasing traﬃc volume. Controlled A/B experiments compare a baseline (Control) against a single-variable change (Variant) using clear hypotheses and statistical significance."
      },
      {
        "title": "Campaign Project",
        "body": "PRACTICE EXERCISE 4: CRO HYPOTHESIS WRITING 1. Why should an A/B test avoid changing five visual elements at once? Write a structured CRO hypothesis for a checkout form with high cart abandonment: CodeLevel Marketing Notes & Practice Guide Page 3 of 3 Write a structured CRO hypothesis for a checkout form with high cart abandonment: CodeLevel Marketing Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice Digital Marketing concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "seo": {
    "title": "SEO Notes",
    "chapters": [
      {
        "title": "SEO Basics",
        "body": "CODELEVEL NOTES • SEARCH ENGINE OPTIMIZATION Complete SEO Notes & Practice Guide Crawling & indexing, search intent, on-page HTML optimization, technical SEO, Core Web Vitals, and exercises after every module. Topic 1: How Search Engines Work (Crawl, Index, Rank) Organic search visibility depends on three sequential stages: Crawling (automated bots discover URLs via links and XML sitemaps), Indexing (rendering page content and storing structured signals in the search index), and Ranking (ordering relevant results based on query intent, page quality, and authority). robots.txt: Controls crawler access to paths, but does not guarantee removal from search results if external pages link to a URL. noindex Meta Tag: Explicitly instructs search engines not to include a page in the index. PRACTICE EXERCISE 1: CRAWLING & INDEXING 1. Why can blocking a page in robots.txt prevent search engines from seeing a noindex tag on that page? Write a valid robots.txt snippet that blocks /admin/ for all user agents and specifies a sitemap URL: Topic 2: Keyword Research & Search Intent Modern keyword strategy prioritizes search intent (the underlying goal of the searcher) over raw search volume alone. Intent Category Query Example & Ideal Page Type Informational \"how does CSS Grid work\" → In-depth tutorial, guide, or reference documentation."
      },
      {
        "title": "Keyword Research",
        "body": "Commercial Investigation \"best static site generators 2026\" → Comparison matrix, benchmarks, and reviews. CodeLevel SEO Notes & Practice Guide Page 1 of 3 Intent Category Query Example & Ideal Page Type Transactional \"buy domain name online\" → Streamlined product or pricing signup page. Navigational \"CodeLevel login\" → Direct brand homepage or portal login screen. PRACTICE EXERCISE 2: SEARCH INTENT MAPPING 1. Classify the query \"python vs javascript for backend\" by search intent and explain what content sections it needs. List three long-tail informational keywords for a beginner SQL tutorial website: Topic 3: On-Page SEO & Semantic HTML Signals On-page optimization helps both users and search crawlers understand a page's topic hierarchy immediately. <head> <title>SQL Joins Explained with Examples | CodeLevel</title> <meta name=\"description\" content=\"Learn INNER, LEFT, RIGHT, and FULL OUTER SQL joins with visual tables and practice queries.\"> <link rel=\"canonical\" href=\"https://example.com/sql-joins\"> </head> Title Tag: Keep primary keyword near the start (~50–60 characters) so it avoids truncation in SERPs."
      },
      {
        "title": "On-Page SEO",
        "body": "Heading Hierarchy & Internal Links: Use descriptive anchor text (avoid \"click here\") to connect related topic clusters. PRACTICE EXERCISE 3: ON-PAGE MARKUP 1. What problem does a <link rel=\"canonical\"> tag solve when URLs have tracking parameters like ?utm_source=email? CodeLevel SEO Notes & Practice Guide Page 2 of 3 2. Write an optimized <title> tag and <meta name=\"description\"> for a complete TypeScript cheat sheet page: Topic 4: Technical SEO, Core Web Vitals & Structured Data Technical SEO ensures fast rendering, mobile usability, clean HTTPS delivery, and rich search snippets via JSON-LD Schema. Core Web Vital What It Measures & Target Threshold LCP (Largest Contentful Paint) Loading speed of main hero image or text block (Target: ≤ 2.5s)."
      },
      {
        "title": "Off-Page & Links",
        "body": "INP (Interaction to Next Paint) Responsiveness across all user clicks/taps/keypresses (Target: ≤ 200ms). CLS (Cumulative Layout Shift) Visual stability without unexpected layout jumps (Target: ≤ 0.1). PRACTICE EXERCISE 4: TECHNICAL AUDITS 1. How does setting explicit width and height attributes on <img> tags improve CLS? List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "Technical SEO",
        "body": "List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3 List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3 List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice SEO concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "video": {
    "title": "Video Editing Notes",
    "chapters": [
      {
        "title": "Editing Basics",
        "body": "CODELEVEL NOTES • VIDEO PRODUCTION & POST-PRODUCTION Complete Video Notes & Practice Guide Technical specifications, storytelling & pacing, audio mixing, color workflow, and export standards with exercises. Topic 1: Resolution, Frame Rates, Codecs & Bitrate Every digital video pipeline balances visual fidelity, motion smoothness, and file size across four core parameters: Resolution (pixel dimensions), Frame Rate (fps), Codec (compression algorithm such as H.264, H.265/HEVC, or Apple ProRes), and Bitrate (data per second in Mbps). Parameter / Standard Technical Details & Common Use 1920×1080 (1080p) / 3840×2160 (4K) Standard 16:9 widescreen aspect ratio; 1080×1920 (9:16) is used for vertical shorts/reels. 24 fps / 30 fps / 60 fps 24 fps gives cinematic motion blur; 30 fps suits tutorials/broadcast; 60+ fps enables smooth slow motion. 180-Degree Shutter Rule Set shutter speed to roughly double the frame rate (e.g., 1/50s at 24/25 fps) for natural motion cadence. PRACTICE EXERCISE 1: CAMERA & TIMELINE SPECS 1."
      },
      {
        "title": "Cuts & Timeline",
        "body": "If you record B-roll at 60 fps and play it back inside a 24 fps timeline, what slow- motion percentage do you achieve? Specify the ideal resolution, aspect ratio, frame rate, and shutter speed for a cinematic YouTube tech review: Topic 2: Story Structure, Hooks, A-Roll & B-Roll Pacing Viewer retention depends on structure and visual momentum. Open with a clear Hook in the first 3–5 seconds, deliver value through structured segments, and maintain engagement by layering B-Roll (cutaway visuals, screen captures, close-ups) over primary spoken A-Roll. CodeLevel Video Notes & Practice Guide Page 1 of 3 J-Cuts & L-Cuts: Overlapping audio before or after a visual cut creates seamless transitions between speakers or scenes. Pattern Interrupts: Subtle punch-ins (e.g., 100% to 112% scale), lower-thirds, and visual diagrams reset viewer attention. PRACTICE EXERCISE 2: EDITING & PACING 1."
      },
      {
        "title": "Audio & Effects",
        "body": "Define the diﬀerence between a J-cut and an L-cut on an editing timeline. Plan a 15-second opening sequence (Hook + Visual B-roll + Audio cue) for a coding tutorial video: Topic 3: Audio Mixing, Levels & Clarity Viewers tolerate average video quality far longer than distorted or muddy audio. Record voice close to the microphone in a treated room, apply gentle high-pass filtering (around 80 Hz) to remove rumble, and balance track levels cleanly. Audio Track Type Target Peak / Loudness Guidelines Primary Dialogue / Voiceover Peaks between -12 dB and -6 dB for clear intelligibility without clipping. Background Music Ducked under speech around -24 dB to -30 dB so vocals remain dominant. Web Delivery Loudness Target integrated loudness around -14 LUFS with true peak below -1.0 dBTP."
      },
      {
        "title": "Reels & Shorts",
        "body": "PRACTICE EXERCISE 3: AUDIO ENGINEERING 1. What happens when digital audio exceeds 0 dBFS, and why can clipping not be easily repaired in post? List a 4-step vocal audio chain (order of eﬀects) to polish raw voiceover recordings: CodeLevel Video Notes & Practice Guide Page 2 of 3 Topic 4: Color Correction, Grading & Delivery Settings Always perform Color Correction first (fixing exposure, white balance, and contrast across clips so shots match) before applying creative Color Grading (LUTs, mood tints, and halation). Export master web deliverables in .mp4 container with H.264 video, Rec. 709 color space, and AAC 48 kHz / 320 kbps stereo audio. PRACTICE EXERCISE 4: COLOR & FINAL EXPORT 1."
      },
      {
        "title": "Client Project",
        "body": "Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3 Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3 Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice Video Editing concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "python": {
    "title": "Python Programming Notes",
    "chapters": [
      {
        "title": "Python Basics",
        "body": "CODELEVEL NOTES • PYTHON PROGRAMMING Complete Python Notes & Practice Guide Core Python syntax, built-in data structures, comprehensions, functions, OOP, file I/O, and exercises after every module. Topic 1: Python Syntax, Dynamic Typing & Core Types Python is a high-level, interpreted language emphasizing readability through significant indentation (4 spaces per block) rather than curly braces. Variables are dynamically typed references bound to strongly typed objects. course_title = \"Python Mastery\" module_count = 6 pass_rate = 94.5 is_published = True print(f\"{course_title}: {module_count} modules ({pass_rate}% pass rate)\") Built-in Type Properties & Mutability int / float / bool Immutable numeric and logical types; int supports arbitrary precision. str Immutable Unicode character sequence supporting slicing (s[0:4]) and f-strings. NoneType Singleton None representing the absence of a value (test using is None). PRACTICE EXERCISE 1: VARIABLES, SLICING & OPERATORS 1. What is the diﬀerence between the division operators / and // in Python 3?"
      },
      {
        "title": "Conditions & Loops",
        "body": "Given text = \"CodeLevel\", write an expression to extract \"Level\" using string slicing: CodeLevel Python Notes & Practice Guide Page 1 of 4 Topic 2: Lists, Tuples, Sets & Dictionaries Python's four foundational container structures cover sequential indexing, immutable records, unique membership, and fast key-value lookup. Collection Syntax Ordered / Mutable / Duplicates list [10, 20, 30] Ordered, mutable, allows duplicate items. tuple (10, 20) Ordered, immutable, allows duplicates; hashable if elements are immutable. set {10, 20, 30} Unordered, mutable, strictly unique elements; O(1) average lookup. dict {\"id\": 1, \"name\": \"Sara\"} Insertion-ordered key-value mapping; keys must be unique and hashable. # List and Dictionary Comprehensions nums = [1, 2, 3, 4, 5, 6] even_squares = [n ** 2 for n in nums if n % 2 == 0] square_map = {n: n ** 2 for n in nums} PRACTICE EXERCISE 2: DATA STRUCTURES & COMPREHENSIONS 1. Why does user[\"age\"] raise a KeyError if \"age\" is missing, and which dictionary method safely returns a default value instead? Write a list comprehension that converts words = [\"html\", \"css\", \"python\"] to uppercase: Topic 3: Functions, *args, **kwargs & Decorators Functions are defined with def and support default arguments, keyword arguments, arbitrary positional tuples (*args), and arbitrary keyword dictionaries (**kwargs). Avoid using mutable objects like [] as default..."
      },
      {
        "title": "Functions",
        "body": "Why is def add_item(item, items=[]): considered a classic Python bug? Write a function summarize(*scores) that returns the minimum, maximum, and average of passed numbers: Topic 4: Classes, OOP & Context Managers (with) Python classes encapsulate state and behavior using __init__ as the initializer and explicit self as the first parameter of instance methods. Context managers (with) guarantee resource cleanup such as closing files automatically. class Student: def __init__(self, name, grade): self.name = name self.grade = grade def is_passing(self): return self.grade >= 60 with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f: f.write(\"Python practice completed.\\n\") PRACTICE EXERCISE 4: CLASSES & FILE HANDLING 1. What is the purpose of self inside a Python class method? CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Files & Data",
        "body": "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Mini Projects",
        "body": "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      }
    ],
    "tips": [
      "Practice Python Programming concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "java": {
    "title": "Java Programming Notes",
    "chapters": [
      {
        "title": "Java Basics",
        "body": "CODELEVEL NOTES • CORE JAVA Complete Java Notes & Practice Guide Detailed core Java concepts, OOP architecture, collections, exception handling, and practice exercises after every topic. Topic 1: Java Execution Model, Types & Variables Java is a strongly typed, class-based, object-oriented programming language designed for portability across platforms (\"Write Once, Run Anywhere\"). Java source files (.java) compile into platform-neutral bytecode (.class), which runs on the Java Virtual Machine (JVM). Java separates data types into primitive types (stored directly by value) and reference types (classes, interfaces, arrays, and strings pointing to heap objects). public class Main { public static void main(String[] args) { int age = 22; double price = 19.99; boolean isActive = true; String language = \"Java\"; System.out.println(language + \" v\" + age + \" - $\" + price + \" (\" + isActive + \")\"); } } Type / Concept Details & Memory Behavior int / long 32-bit and 64-bit signed integers; use L suﬃx for long literals. double / float 64-bit and 32-bit IEEE 754 floating-point numbers; double is default for decimals. boolean Holds strictly true or false (not interchangeable with integers). String Immutable reference object representing a sequence of UTF-16 characters. PRACTICE EXERCISE 1: JVM, VARIABLES & TYPES 1."
      },
      {
        "title": "Control Flow",
        "body": "What is the diﬀerence between Java bytecode and native machine code? Declare a final constant named MAX_USERS set to 100 and print it inside a main method: CodeLevel Java Notes & Practice Guide Page 1 of 5 Topic 2: Control Flow, Loops & Arrays Conditional statements (if-else, switch) direct execution paths based on boolean expressions or values, while loops (for, enhanced for-each, while, do-while) repeat blocks of code. Arrays in Java have a fixed length once created and store elements of a single type in contiguous or indexed structures. int[] scores = {85, 92, 78, 95}; int total = 0; for (int score : scores) { total += score; } double average = (double) total / scores.length; Enhanced for-each: Clean iteration over arrays and collections when index mutation is not needed. Integer Division Trap: Dividing int by int truncates decimals; cast one operand to double first. break & continue: Exit a loop immediately or skip to the next iteration. PRACTICE EXERCISE 2: LOOPS & ARRAYS 1. What happens if you access arr[arr.length] on a Java array of size 5?"
      },
      {
        "title": "OOP",
        "body": "Write a loop that prints only even numbers from an integer array int[] nums = {3, 8, 12, 5, 10};: CodeLevel Java Notes & Practice Guide Page 2 of 5 Topic 3: Object-Oriented Programming (OOP) Java enforces object-oriented design through four core pillars: Encapsulation (bundling data and methods while hiding internal state with private fields and public getters/setters), Inheritance (extends), Polymorphism (method overriding and overloading), and Abstraction (abstract classes and interface contracts). public class BankAccount { private final String owner; private double balance; public BankAccount(String owner, double initialBalance) { this.owner = owner; this.balance = Math.max(0, initialBalance); } public void deposit(double amount) { if (amount > 0) { balance += amount; } } public double getBalance() { return balance; } } PRACTICE EXERCISE 3: ENCAPSULATION & INHERITANCE 1. State the diﬀerence between method overloading and method overriding in Java. Create a subclass SavingsAccount extending BankAccount with an interestRate field: CodeLevel Java Notes & Practice Guide Page 3 of 5 Topic 4: Interfaces, Generics & Collections Framework Interfaces define behavioral contracts that classes implement with implements. Generics (<T>) provide compile-time type safety without casting, and the Collections Framework oﬀers dynamic data structures. Collection Type Characteristics & Common..."
      },
      {
        "title": "Collections",
        "body": "HashMap<K, V> Stores key-value pairs; each key maps to at most one value. List<String> tasks = new ArrayList<>(); tasks.add(\"Write unit tests\"); tasks.add(\"Review pull request\"); Map<String, Integer> inventory = new HashMap<>(); inventory.put(\"Keyboard\", 45); PRACTICE EXERCISE 4: GENERICS & COLLECTIONS 1. Why should you avoid raw types like List list = new ArrayList(); in modern Java? Initialize a Map<String, Double> of course grades, add two entries, and retrieve one value: CodeLevel Java Notes & Practice Guide Page 4 of 5 Topic 5: Exception Handling & Clean Resource Management Exceptions represent runtime anomalies that disrupt normal program flow. Checked exceptions (such as IOException) must be declared or caught, whereas unchecked exceptions (subclasses of RuntimeException, like NullPointerException) indicate programming errors. try (BufferedReader reader = Files.newBufferedReader(Path.of(\"data.txt\"))) { String line = reader.readLine(); System.out.println(line); } catch (IOException ex) { System.err.println(\"File read failed: \" + ex.getMessage()); } PRACTICE EXERCISE 5: TRY-CATCH & TRY-WITH-RESOURCES 1. How does try-with-resources automatically manage closable objects even when an exception occurs?"
      },
      {
        "title": "Mini Projects",
        "body": "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5 Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5 Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5"
      }
    ],
    "tips": [
      "Practice Java Programming concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "cpp": {
    "title": "C++ Programming Notes",
    "chapters": [
      {
        "title": "C++ Basics",
        "body": "CODELEVEL NOTES • MODERN C++ (C++17 / C++20) Complete C++ Notes & Practice Guide Compilation pipeline, pointers & references, RAII memory management, STL containers, OOP, and coding exercises. Topic 1: C++ Program Structure, Types & I/O Streams C++ is a statically typed, compiled systems and application language oﬀering direct hardware control alongside zero-overhead abstractions. Source files compile via preprocessing, compilation, assembly, and linking into native machine executables. #include <iostream> #include <string> int main() { std::string course = \"C++ Systems\"; int modules = 12; std::cout << course << \": \" << modules << \" modules\\n\"; return 0; } PRACTICE EXERCISE 1: COMPILATION & BASIC SYNTAX 1. Why is using namespace std; discouraged inside C++ header files (.hpp / .h)? Write a C++ main() function that reads two integers from std::cin and prints their product: Topic 2: Pointers, References & Smart Pointers (RAII) A reference (int& ref = x;) is a non-null alias bound permanently to an existing variable, whereas a pointer (int* ptr = &x;) stores a memory address and can be reassigned or nullptr. Modern C++ manages heap memory via RAII smart pointers (std::unique_ptr, std::shared_ptr) rather than raw new/delete."
      },
      {
        "title": "Conditions & Loops",
        "body": "CodeLevel C++ Notes & Practice Guide Page 1 of 3 #include <memory> void increment(int& value) { value += 1; } auto ptr = std::make_unique<int>(42); // automatically freed on scope exit PRACTICE EXERCISE 2: MEMORY & REFERENCES 1. List two key diﬀerences between a C++ pointer (T*) and a C++ reference (T&). Write a function signature printSummary that accepts a large std::string without copying it and prevents mutation: Topic 3: Classes, Constructors & Polymorphism C++ classes default to private member access and initialize fields eﬃciently via member initializer lists. Runtime polymorphism requires virtual base methods overridden with the override specifier and a virtual base destructor. class Shape { public: virtual double area() const = 0; // pure virtual interface virtual ~Shape() = default; }; class Square : public Shape { double side; public: explicit Square(double s) : side(s) {} double area() const override { return side * side; } }; CodeLevel C++ Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: OBJECT-ORIENTED C++ 1. Why must a polymorphic base class declare a virtual destructor? Implement a Circle class inheriting from Shape above with a radius member and area() method: Topic 4: Standard Template Library (STL) & Algorithms The STL provides generic containers and algorithms separated by iterators."
      },
      {
        "title": "Functions & Arrays",
        "body": "STL Container Underlying Structure & Complexity std::vector<T> Contiguous dynamic array; O(1) random access and amortized O(1) push_back. std::unordered_map<K, V> Hash table with average O(1) lookup, insertion, and deletion. std::map<K, V> Balanced red-black tree keeping keys sorted with O(log n) operations. PRACTICE EXERCISE 4: STL CONTAINERS & LOOPS 1. When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3 When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "Pointers & OOP",
        "body": "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3 When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3 When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "Mini Projects",
        "body": "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3 When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3 When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice C++ Programming concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "bootstrap": {
    "title": "Bootstrap Notes",
    "chapters": [
      {
        "title": "Bootstrap Intro",
        "body": "CODELEVEL NOTES • BOOTSTRAP 5 FRAMEWORK Complete Bootstrap Notes & Practice Guide 12-column responsive grid system, spacing & display utilities, UI components, interactive JS plugins, and exercises. Topic 1: The 12-Column Responsive Grid System Bootstrap 5 builds responsive layouts using Flexbox containers, rows, and a 12-column grid across six breakpoints (xs, sm, md, lg, xl, xxl). Always place columns (.col-*) as direct children of .row inside a .container or .container-fluid. <div class=\"container my-4\"> <div class=\"row g-3\"> <div class=\"col-12 col-md-8\">Main Article (8 cols on md+)</div> <div class=\"col-12 col-md-4\">Sidebar (4 cols on md+)</div> </div> </div> PRACTICE EXERCISE 1: GRID MATH & BREAKPOINTS 1."
      },
      {
        "title": "Grid & Layout",
        "body": "What happens in Bootstrap when columns inside a single .row add up to more than 12 (e.g., two .col-8 divs)? Write a Bootstrap grid row containing 4 equal cards on desktop (lg), 2 cards per row on tablet (md), and 1 per row on mobile: Topic 2: Spacing, Display & Flexbox Utilities Bootstrap spacing utilities follow the syntax {property}{sides}-{size} where m is margin, p is padding, sides are t, b, s, e, x, y, and sizes range from 0 to 5 (plus auto). CodeLevel Bootstrap Notes & Practice Guide Page 1 of 2 Utility Class CSS Eﬀect d-flex justify-content-between align-items-center Creates a horizontal Flexbox container with space- between and vertical centering. ms-auto / me-3 Logical start/end margins (RTL-friendly replacements for left/right). d-none d-lg-block Hides an element on smaller screens and displays it as block on lg and above."
      },
      {
        "title": "Components",
        "body": "PRACTICE EXERCISE 2: UTILITY CLASSES 1. Why did Bootstrap 5 replace ml-* and mr-* with ms-* and me-*? Write a Bootstrap badge and alert banner using contextual classes (bg-success, alert-warning): Topic 3: Prebuilt Components & Data Attributes Bootstrap ships accessible components (Navbar, Card, Modal, Accordion, Form Controls) powered declaratively via data-bs-* attributes without writing custom JavaScript. <button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs- target=\"#signupModal\"> Open Signup </button> PRACTICE EXERCISE 3: INTERACTIVE COMPONENTS 1."
      },
      {
        "title": "Forms & Navbar",
        "body": "Which two data-bs-* attributes connect a trigger button to a collapsible menu or modal dialog? Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2 Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Real Website",
        "body": "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2 Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2 Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice Bootstrap concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "excel": {
    "title": "MS Office & Excel Notes",
    "chapters": [
      {
        "title": "Word",
        "body": "CODELEVEL NOTES • MICROSOFT EXCEL & SPREADSHEET MODELING Complete Excel Notes & Practice Guide Cell referencing, logical & conditional formulas, XLOOKUP / INDEX-MATCH, PivotTables, and hands-on formula exercises. Topic 1: Cell Referencing & Core Calculation Formulas Every Excel formula begins with =. Understanding how references behave when copied across rows and columns prevents broken financial and analytical models. Reference Type Example & Copy Behavior Relative Reference A2 — shifts both row and column automatically when dragged/copied. Absolute Reference $A$2 — locks both column A and row 2 (ideal for tax rates or fixed assumptions). Mixed Reference $A2 (locks column) or A$2 (locks row) for two-way sensitivity tables."
      },
      {
        "title": "Excel Basics",
        "body": "PRACTICE EXERCISE 1: REFERENCES & CORE FUNCTIONS 1. If cell C2 contains =B2*$F$1 and is copied down to C5, what does the formula become? Write an Excel formula in D2 that calculates total price (B2 * C2) and wraps it in IFERROR to return 0 on error: Topic 2: Logical & Conditional Aggregation Functions Decision logic and filtered summaries rely on IF, AND, OR, COUNTIFS, SUMIFS, and AVERAGEIFS. =IF(AND(B2>=50, C2>=75), \"Certified\", \"Pending\") =SUMIFS(D2:D100, A2:A100, \"North\", C2:C100, \">500\") CodeLevel Excel Notes & Practice Guide Page 1 of 3 PRACTICE EXERCISE 2: CONDITIONAL LOGIC 1. What is the argument order diﬀerence between SUMIF and SUMIFS? Write a COUNTIFS formula counting rows where Region (A2:A50) is \"Lahore\" and Status (B2:B50) is \"Paid\": Topic 3: Modern Lookups (XLOOKUP & INDEX-MATCH) XLOOKUP replaces legacy VLOOKUP by searching left or right, defaulting to exact match, and oﬀering a built-in if_not_found fallback. =XLOOKUP(E2, A2:A200, C2:C200, \"Not Found\") =INDEX(C2:C200, MATCH(E2, A2:A200, 0)) PRACTICE EXERCISE 3: LOOKUP FORMULAS 1. Give two reasons why XLOOKUP is safer and more flexible than VLOOKUP."
      },
      {
        "title": "Excel Formulas",
        "body": "Write an XLOOKUP formula searching for employee ID G2 in A2:A50 and returning their department from D2:D50: Topic 4: Excel Tables, Data Validation & PivotTables Convert raw ranges into structured Excel Tables (Ctrl + T) for automatic formula expansion and readable structured references (e.g., =SUM(Sales[Revenue])). Use Data Validation for dropdown lists and PivotTables to slice multi-thousand-row datasets interactively by Rows, Columns, Values, and Filters. CodeLevel Excel Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 4: DATA MODELING & PIVOTTABLES 1. In a PivotTable, which field area should contain numeric metrics like Sales Amount versus categorical fields like Month? List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "PowerPoint",
        "body": "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3 List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3 List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "Office Project",
        "body": "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3 List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3 List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice MS Office & Excel concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "computer": {
    "title": "Computer Basics Notes",
    "chapters": [
      {
        "title": "Computer Intro",
        "body": "Computer Basics Notes Computer Basics Notes Chapter 1: Computer Intro - A computer is an electronic machine that processes data into inform Chapter 2: Windows and Files - Use File Explorer to manage folders and files. You can copy, pas Chapter 3: Typing - Learn home row keys, proper posture, and practice daily to improve typing s Chapter 4: Internet and Email - Use browsers to search safely. Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and"
      },
      {
        "title": "Windows & Files",
        "body": "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and"
      },
      {
        "title": "Typing",
        "body": "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and"
      },
      {
        "title": "Internet & Email",
        "body": "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and"
      },
      {
        "title": "Safety & Tips",
        "body": "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and"
      }
    ],
    "tips": [
      "Practice Computer Basics concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "math": {
    "title": "Mathematics Notes",
    "chapters": [
      {
        "title": "Number Basics",
        "body": "Mathematics Notes Mathematics Notes Chapter 1: Number Basics - Integers, fractions, decimals, and percentages are core number types Chapter 2: Algebra - Variables represent unknown values. Solve equations by keeping both sides Chapter 3: Geometry - Study shapes, angles, perimeter, and area. Common shapes include triangle Chapter 4: Trigonometry - Sin, cos, and tan relate angles to sides in right triangles."
      },
      {
        "title": "Algebra",
        "body": "Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers."
      },
      {
        "title": "Geometry",
        "body": "Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers."
      },
      {
        "title": "Trigonometry",
        "body": "Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers."
      },
      {
        "title": "Practice Papers",
        "body": "Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers. Chapter 5: Practice - Solve problems step by step, check units, and verify answers."
      }
    ],
    "tips": [
      "Practice Mathematics concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "physics": {
    "title": "Physics Notes",
    "chapters": [
      {
        "title": "Units & Measurement",
        "body": "Physics Notes Physics Notes Chapter 1: Units and Measurement - SI units include meter, kilogram, and second. Accurate measu Chapter 2: Motion - Speed is distance over time. Velocity includes direction; acceleration is c Chapter 3: Force and Energy - Newton’s laws explain motion."
      },
      {
        "title": "Motion",
        "body": "Work and energy describe how forces Chapter 4: Waves and Light - Waves carry energy. Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni"
      },
      {
        "title": "Force & Energy",
        "body": "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni"
      },
      {
        "title": "Waves & Light",
        "body": "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni"
      },
      {
        "title": "Practice Papers",
        "body": "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni"
      }
    ],
    "tips": [
      "Practice Physics concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "html": {
    "title": "HTML (One Shot) Notes",
    "chapters": [
      {
        "title": "HTML Intro",
        "body": "WEB DEVELOPMENT FUNDAMENTALS • WORKBOOK Complete HTML5 Reference & Practice Guide Detailed conceptual explanations, syntax structures, and hands-on coding exercises after every module. Topic 1: HTML Document Structure & Anatomy HyperText Markup Language (HTML) is the foundational language used to structure content on the web. Every HTML document consists of nested elements defined by opening and closing tags (e.g., <p>Content</p>), along with self-closing void elements such as <br>, <hr>, and <img>. A valid HTML5 document always begins with a document type declaration followed by the root element, which splits into metadata (<head>) and visible page content (<body>). <!DOCTYPE html> <html lang=\"en\"> <head> <meta charset=\"UTF-8\"> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> <title>My First Web Page</title> </head> <body> <h1>Welcome to HTML5</h1> <p>This paragraph is rendered inside the browser viewport.</p> </body> </html> Component Role & Purpose <!DOCTYPE html> Instructs the web browser to render the document in standard HTML5 mode. <html lang=\"en\"> The root wrapper element; the lang attribute declares the primary language for accessibility and search engines. <head> Contains machine-readable metadata, character encoding, page title, and linked stylesheets. <body> Holds all visible content rendered to the user, including text, media, links, and..."
      },
      {
        "title": "Tags & Text",
        "body": "Write a complete minimal HTML5 boilerplate with the title \"Portfolio\" and an <h1> heading saying \"Hello World\": Topic 2: Text Formatting, Headings & Lists HTML provides six levels of headings (<h1> through <h6>) to establish a logical outline. Use <h1> once for the main page title, and descend sequentially without skipping levels. For inline emphasis, prefer semantic tags over purely visual ones. <strong> vs. <b>: <strong> indicates high importance (announced with emphasis by screen readers), whereas <b> is purely stylistic bolding. <em> vs. <i>: <em> adds stress emphasis to change sentence meaning; <i> marks technical terms, foreign words, or titles. Lists: Use <ul> for unordered bulleted items, <ol> for numbered sequences, and <dl> (with <dt> and <dd>) for key-value definitions. <article> <h2>Deployment Checklist</h2> <p>Ensure all <strong>environment variables</strong> are verified before release.</p> <ol> <li>Run automated unit tests.</li> <li>Build production bundle.</li> </ol> </article> Complete HTML5 Reference & Practice Guide Page 2 of 6 PRACTICE EXERCISE 2: TEXT & LISTS 1. When should you choose <ol> instead of <ul>? Write HTML markup for a definition list (<dl>) defining the terms HTML and CSS: Topic 3: Links, Images & File Paths Hyperlinks connect web pages using the anchor element <a> and its mandatory href attribute."
      },
      {
        "title": "Links & Images",
        "body": "Images are embedded with the void element <img>, requiring both src (image path) and alt (descriptive alternative text for screen readers and broken links). Tag & Attributes Behavior & Best Practice <a href=\"about.html\"> Relative path linking to a file in the same directory. <a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\"> Opens an external URL in a new tab safely without exposing window.opener. <a href=\"#section-2\"> Fragment identifier jumping to an element with id=\"section-2\" on the same page. <img src=\"images/logo.png\" alt=\"Company Logo\" width=\"180\"> Embeds an image from a subfolder with explicit width to prevent layout shift. PRACTICE EXERCISE 3: NAVIGATION & MEDIA 1. Why is the alt attribute critical on every <img> tag even when the image loads properly? Write an anchor tag that wraps an image (banner.jpg) and links to contact.html: Complete HTML5 Reference & Practice Guide Page 3 of 6 Topic 4: Structured Data Tables HTML tables organize tabular data into rows and columns. Never use tables for page layout."
      },
      {
        "title": "Forms & Tables",
        "body": "Always separate header rows from data rows using <thead> and <tbody>, and add scope=\"col\" or scope=\"row\" to <th> cells so assistive technologies map headers accurately. <table> <thead> <tr> <th scope=\"col\">Course</th> <th scope=\"col\">Duration</th> </tr> </thead> <tbody> <tr> <td>HTML5 Basics</td> <td>2 Weeks</td> </tr> </tbody> </table> PRACTICE EXERCISE 4: BUILDING A TABLE 1. Which attributes allow a table cell to merge horizontally across columns or vertically across rows? Write a complete HTML table with <thead> and <tbody> displaying two products with columns Item and Price: Complete HTML5 Reference & Practice Guide Page 4 of 6 Topic 5: HTML Forms & User Input The <form> element collects user input and submits it to a server via action (destination URL) and method (GET or POST). Every form control should be paired with a <label> whose for attribute matches the input's id. <form action=\"/register\" method=\"POST\"> <label for=\"user-email\">Email Address:</label> <input type=\"email\" id=\"user-email\" name=\"email\" required placeholder=\"you@example.com\"> <label for=\"role\">Role:</label> <select id=\"role\" name=\"role\"> <option value=\"student\">Student</option> <option value=\"developer\">Developer</option> </select> <button type=\"submit\">Create Account</button> </form> PRACTICE EXERCISE 5: INTERACTIVE FORM CONTROLS 1. What is the diﬀerence between the id attribute and the name attribute..."
      },
      {
        "title": "Mini Website",
        "body": "Complete HTML5 Reference & Practice Guide Page 5 of 6 Semantic Tag Intended Structural Purpose <header> Introductory content or navigational aids for a page or section. <nav> Major navigation block containing primary site or page links. <main> The dominant, unique central content of the document (only one visible per page). <article> Self-contained, independently distributable composition (blog post, news card, forum comment). <section> Thematic grouping of content, typically introduced by a heading. <aside> Tangentially related content such as sidebars, pull quotes, or related links. <footer> Closing metadata such as copyright notices, author info, and secondary links. PRACTICE EXERCISE 6: SEMANTIC REFACTORING & CAPSTONE 1. Convert this non-semantic layout into clean semantic HTML5 tags: <div id=\"top\">, <div id=\"menu\">, <div id=\"content\">, and <div id=\"bottom\">. Write a semantic blog post structure using <article>, <header>, <h2>, <p>, and <footer>: Complete HTML5 Reference & Practice Guide Page 6 of 6 Convert this non-semantic layout into clean semantic HTML5 tags: <div id=\"top\">, <div id=\"menu\">, <div id=\"content\">, and <div id=\"bottom\">. Write a semantic blog post structure using <article>, <header>, <h2>, <p>, and <footer>: Complete HTML5 Reference & Practice Guide Page 6 of 6"
      }
    ],
    "tips": [
      "Practice HTML (One Shot) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "css": {
    "title": "CSS (One Shot) Notes",
    "chapters": [
      {
        "title": "CSS Intro",
        "body": "WEB STYLING & LAYOUT • WORKBOOK Complete CSS3 Reference & Practice Guide Core styling mechanics, selectors, box model, modern layout systems, and hands-on coding exercises after every module. Topic 1: CSS Syntax, Inclusion Methods & Cascade Cascading Style Sheets (CSS) controls the visual presentation of HTML elements. A CSS rule consists of a selector pointing to the target HTML element and a declaration block wrapped in curly braces containing property-value pairs. Styles can be applied in three ways: Inline (style=\"...\" attribute on an element), Internal (inside a <style> tag in the <head>), and External (linked via <link rel=\"stylesheet\" href=\"styles.css\">, which is the standard best practice). /* External stylesheet rule structure */ h1 { color: #1e1b4b; font-size: 2rem; margin-bottom: 16px; } Cascade Priority Rule Origin & Specificity Weight 1 (Highest) Inline styles directly on an HTML element (style=\"color: red;\") 2 ID selectors (#header) 3 Class selectors (.card), attribute selectors ([type=\"text\"]), and pseudo- classes (:hover) 4 (Lowest) Type/element selectors (p, div) and pseudo-elements (::before) PRACTICE EXERCISE 1: SYNTAX & CASCADE 1. If a paragraph has both class=\"intro\" (setting color: blue;) and id=\"lead\" (setting color: green;), which color will render and why? Write the HTML <link> tag used inside <head> to attach an external stylesheet named main.css:..."
      },
      {
        "title": "Colors & Fonts",
        "body": "Setting box-sizing: border-box; forces width and height to include padding and borders, making layouts predictable. *, *::before, *::after { box-sizing: border-box; } .card { width: 320px; padding: 16px 20px; /* top/bottom 16px, left/right 20px */ border: 1px solid #cbd5e1; margin: 0 auto 24px auto; /* centers block horizontally */ } Absolute Units: px (pixels) for crisp borders and fine details. Relative Units: rem (relative to root <html> font size), em (relative to parent font size), % (percentage of parent container), and vw / vh (viewport width/height). PRACTICE EXERCISE 3: BOX MODEL CALCULATIONS 1. An element has width: 200px, padding: 20px, and border: 5px solid black. Calculate its total rendered width under content-box vs. border-box. Write a CSS rule for class .alert-box with border-box sizing, 15px padding on all sides, a 4px solid left border in #4f46e5, and 20px bottom margin: Complete CSS3 Reference & Practice Guide Page 3 of 10 Topic 4: Typography, Colors & Backgrounds Readable web typography relies on deliberate hierarchy, line height, and contrast. Always specify a fallback font stack ending in a generic family (sans-serif, serif, or monospace). body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 1rem; line-height: 1.6; color: #1e293b; background-color: #f8fafc; } Color Format Syntax Example & Use Case Hexadecimal #4f46e5 (Compact..."
      },
      {
        "title": "Box Model",
        "body": "When flex-direction is changed to column, which axis does justify-content control? Write CSS for a .center-stage container that centers a child element both horizontally and vertically inside a 100vh viewport: Topic 6: CSS Grid & Responsive Media Queries CSS Grid is a 2-dimensional layout system capable of handling rows and columns simultaneously. Combined with Media Queries (@media), layouts adapt seamlessly across mobile, tablet, and desktop screens. Complete CSS3 Reference & Practice Guide Page 5 of 10 .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; } @media (max-width: 768px) { .product-grid { grid-template-columns: 1fr; /* single column on mobile */ } } Grid / Responsive Feature Functionality 1fr (Fractional Unit) Distributes available free space proportionally across grid tracks. repeat(auto-fit, minmax(240px, 1fr)) Creates fluid responsive columns automatically without needing media queries. @media (min-width: 1024px) Mobile-first breakpoint applying rules when viewport width is at least 1024px. PRACTICE EXERCISE 6: RESPONSIVE GRID LAYOUT 1. What does the fr unit stand for, and how does grid-template-columns: 1fr 2fr; divide a 600px container (with zero gap)? Write CSS for a .gallery grid with 4 equal columns and a 16px gap that switches to 2 columns on screens 600px wide or smaller: Topic 7: CSS Positioning & Stacking Context (Z-Index)..."
      },
      {
        "title": "Flexbox & Grid",
        "body": "Timing Functions: ease (natural acceleration/deceleration), linear (constant speed), ease-in-out, and custom cubic-bezier() curves. animation Shorthand: Combines name, duration, timing function, delay, iteration count (infinite), and direction (alternate). PRACTICE EXERCISE 8: MOTION & INTERACTIVITY 1. Why is animating transform: translateX(50px) better for browser performance than animating margin-left: 50px? Write a @keyframes rule named fadeIn that transitions opacity from 0 to 1, and apply it to .modal over 0.4s: Complete CSS3 Reference & Practice Guide Page 8 of 10 Topic 9: CSS Variables (Custom Properties) & Calc() CSS Custom Properties store reusable values (colors, spacing scales, font sizes) directly in CSS. Unlike preprocessor variables, CSS variables live in the DOM, cascade naturally, and can be updated dynamically for dark mode or responsive themes. :root { --brand-primary: #4338ca; --surface-bg: #ffffff; --text-main: #1e293b; --spacing-unit: 8px; } .panel { background-color: var(--surface-bg); color: var(--text-main); padding: calc(var(--spacing-unit) * 3); border-top: 3px solid var(--brand-primary); } The calc() function performs real-time mathematical calculations mixing diﬀerent units— such as width: calc(100% - 260px); for a fluid content area beside a fixed sidebar. PRACTICE EXERCISE 9: DESIGN TOKENS & DYNAMIC MATH 1. What is the purpose of declaring custom..."
      },
      {
        "title": "Mini Website",
        "body": "Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10 Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10 Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10"
      }
    ],
    "tips": [
      "Practice CSS (One Shot) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "pyoneshot": {
    "title": "Python (One Shot) Notes",
    "chapters": [
      {
        "title": "Python Basics",
        "body": "CODELEVEL NOTES • PYTHON PROGRAMMING Complete Python Notes & Practice Guide Core Python syntax, built-in data structures, comprehensions, functions, OOP, file I/O, and exercises after every module. Topic 1: Python Syntax, Dynamic Typing & Core Types Python is a high-level, interpreted language emphasizing readability through significant indentation (4 spaces per block) rather than curly braces. Variables are dynamically typed references bound to strongly typed objects. course_title = \"Python Mastery\" module_count = 6 pass_rate = 94.5 is_published = True print(f\"{course_title}: {module_count} modules ({pass_rate}% pass rate)\") Built-in Type Properties & Mutability int / float / bool Immutable numeric and logical types; int supports arbitrary precision. str Immutable Unicode character sequence supporting slicing (s[0:4]) and f-strings. NoneType Singleton None representing the absence of a value (test using is None). PRACTICE EXERCISE 1: VARIABLES, SLICING & OPERATORS 1. What is the diﬀerence between the division operators / and // in Python 3?"
      },
      {
        "title": "Conditions & Loops",
        "body": "Given text = \"CodeLevel\", write an expression to extract \"Level\" using string slicing: CodeLevel Python Notes & Practice Guide Page 1 of 4 Topic 2: Lists, Tuples, Sets & Dictionaries Python's four foundational container structures cover sequential indexing, immutable records, unique membership, and fast key-value lookup. Collection Syntax Ordered / Mutable / Duplicates list [10, 20, 30] Ordered, mutable, allows duplicate items. tuple (10, 20) Ordered, immutable, allows duplicates; hashable if elements are immutable. set {10, 20, 30} Unordered, mutable, strictly unique elements; O(1) average lookup. dict {\"id\": 1, \"name\": \"Sara\"} Insertion-ordered key-value mapping; keys must be unique and hashable. # List and Dictionary Comprehensions nums = [1, 2, 3, 4, 5, 6] even_squares = [n ** 2 for n in nums if n % 2 == 0] square_map = {n: n ** 2 for n in nums} PRACTICE EXERCISE 2: DATA STRUCTURES & COMPREHENSIONS 1. Why does user[\"age\"] raise a KeyError if \"age\" is missing, and which dictionary method safely returns a default value instead? Write a list comprehension that converts words = [\"html\", \"css\", \"python\"] to uppercase: Topic 3: Functions, *args, **kwargs & Decorators Functions are defined with def and support default arguments, keyword arguments, arbitrary positional tuples (*args), and arbitrary keyword dictionaries (**kwargs). Avoid using mutable objects like [] as default..."
      },
      {
        "title": "Functions",
        "body": "Why is def add_item(item, items=[]): considered a classic Python bug? Write a function summarize(*scores) that returns the minimum, maximum, and average of passed numbers: Topic 4: Classes, OOP & Context Managers (with) Python classes encapsulate state and behavior using __init__ as the initializer and explicit self as the first parameter of instance methods. Context managers (with) guarantee resource cleanup such as closing files automatically. class Student: def __init__(self, name, grade): self.name = name self.grade = grade def is_passing(self): return self.grade >= 60 with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f: f.write(\"Python practice completed.\\n\") PRACTICE EXERCISE 4: CLASSES & FILE HANDLING 1. What is the purpose of self inside a Python class method? CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Files & Data",
        "body": "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Mini Projects",
        "body": "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4 CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4"
      }
    ],
    "tips": [
      "Practice Python (One Shot) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "sql": {
    "title": "SQL (One Shot) Notes",
    "chapters": [
      {
        "title": "SQL Intro",
        "body": "CODELEVEL NOTES • RELATIONAL DATABASES & SQL Complete SQL Notes & Practice Guide Querying & filtering, aggregations, relational joins, schema design, indexes, and SQL exercises after every module. Topic 1: Querying, Filtering & Sorting (SELECT) Structured Query Language (SQL) retrieves and manipulates data stored in relational tables. Although SELECT appears first when writing a query, the database engine logically evaluates clauses in the order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. SELECT id, full_name, department, salary FROM employees WHERE department = 'Engineering' AND salary >= 75000 ORDER BY salary DESC LIMIT 10; NULL Handling: Never compare with = NULL; always use IS NULL or IS NOT NULL. Pattern Matching: LIKE 'A%' matches strings starting with A; IN ('HR', 'Sales') checks set membership cleanly. PRACTICE EXERCISE 1: FILTERING & ORDERING 1."
      },
      {
        "title": "SELECT & Filters",
        "body": "Why does WHERE bonus = NULL return zero rows even when rows have missing bonus values? Write a query to select title and price from books where price is between 15 and 40, sorted cheapest first: CodeLevel SQL Notes & Practice Guide Page 1 of 4 Topic 2: Aggregate Functions, GROUP BY & HAVING Aggregate functions (COUNT, SUM, AVG, MIN, MAX) collapse multiple rows into summary metrics. Use WHERE to filter individual rows before grouping, and HAVING to filter aggregated groups after grouping. SELECT department, COUNT(*) AS headcount, ROUND(AVG(salary), 2) AS avg_salary FROM employees WHERE is_active = TRUE GROUP BY department HAVING COUNT(*) >= 5 ORDER BY avg_salary DESC; PRACTICE EXERCISE 2: GROUPING & AGGREGATION 1. Explain the diﬀerence between COUNT(*) and COUNT(email) when some rows have NULL emails. Write a query on orders(customer_id, total_amount) showing each customer's total spend for customers who spent over 500: Topic 3: Relational Joins (INNER, LEFT, RIGHT, FULL) Joins combine rows from two or more tables based on related keys (typically a Primary Key matched to a Foreign Key)."
      },
      {
        "title": "Joins",
        "body": "Join Type Returned Rows INNER JOIN Only rows where matching key values exist in both tables. LEFT JOIN All rows from the left table, plus matched rows from the right table (NULL if unmatched). CodeLevel SQL Notes & Practice Guide Page 2 of 4 Join Type Returned Rows RIGHT JOIN All rows from the right table, plus matched rows from the left table. FULL OUTER JOIN All rows from both tables, filling NULL where either side has no match. SELECT c.name AS customer_name, o.id AS order_id, o.total_amount FROM customers c LEFT JOIN orders o ON c.id = o.customer_id; PRACTICE EXERCISE 3: WRITING JOINS 1. How can you use a LEFT JOIN to find all customers who have never placed an order?"
      },
      {
        "title": "Group & Aggregate",
        "body": "Write an INNER JOIN between students(id, name) and enrollments(student_id, course_name): Topic 4: DDL, Constraints, Transactions & Indexes Data Definition Language (DDL) defines table schemas and integrity rules (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK). Indexes speed up read lookups on frequently queried columns at the cost of extra storage and slightly slower writes. CREATE TABLE users ( id SERIAL PRIMARY KEY, email VARCHAR(255) NOT NULL UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ); CREATE INDEX idx_users_email ON users(email); CodeLevel SQL Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: SCHEMA DESIGN & SAFETY 1. Why should you always include a WHERE clause (and test with SELECT first) before running UPDATE or DELETE? Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Practice Queries",
        "body": "Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4 Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4 Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4"
      }
    ],
    "tips": [
      "Practice SQL (One Shot) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "javavideo": {
    "title": "Java (Video Course) Notes",
    "chapters": [
      {
        "title": "Java Basics",
        "body": "CODELEVEL NOTES • CORE JAVA Complete Java Notes & Practice Guide Detailed core Java concepts, OOP architecture, collections, exception handling, and practice exercises after every topic. Topic 1: Java Execution Model, Types & Variables Java is a strongly typed, class-based, object-oriented programming language designed for portability across platforms (\"Write Once, Run Anywhere\"). Java source files (.java) compile into platform-neutral bytecode (.class), which runs on the Java Virtual Machine (JVM). Java separates data types into primitive types (stored directly by value) and reference types (classes, interfaces, arrays, and strings pointing to heap objects). public class Main { public static void main(String[] args) { int age = 22; double price = 19.99; boolean isActive = true; String language = \"Java\"; System.out.println(language + \" v\" + age + \" - $\" + price + \" (\" + isActive + \")\"); } } Type / Concept Details & Memory Behavior int / long 32-bit and 64-bit signed integers; use L suﬃx for long literals. double / float 64-bit and 32-bit IEEE 754 floating-point numbers; double is default for decimals. boolean Holds strictly true or false (not interchangeable with integers). String Immutable reference object representing a sequence of UTF-16 characters. PRACTICE EXERCISE 1: JVM, VARIABLES & TYPES 1."
      },
      {
        "title": "Control Flow",
        "body": "What is the diﬀerence between Java bytecode and native machine code? Declare a final constant named MAX_USERS set to 100 and print it inside a main method: CodeLevel Java Notes & Practice Guide Page 1 of 5 Topic 2: Control Flow, Loops & Arrays Conditional statements (if-else, switch) direct execution paths based on boolean expressions or values, while loops (for, enhanced for-each, while, do-while) repeat blocks of code. Arrays in Java have a fixed length once created and store elements of a single type in contiguous or indexed structures. int[] scores = {85, 92, 78, 95}; int total = 0; for (int score : scores) { total += score; } double average = (double) total / scores.length; Enhanced for-each: Clean iteration over arrays and collections when index mutation is not needed. Integer Division Trap: Dividing int by int truncates decimals; cast one operand to double first. break & continue: Exit a loop immediately or skip to the next iteration. PRACTICE EXERCISE 2: LOOPS & ARRAYS 1. What happens if you access arr[arr.length] on a Java array of size 5?"
      },
      {
        "title": "OOP",
        "body": "Write a loop that prints only even numbers from an integer array int[] nums = {3, 8, 12, 5, 10};: CodeLevel Java Notes & Practice Guide Page 2 of 5 Topic 3: Object-Oriented Programming (OOP) Java enforces object-oriented design through four core pillars: Encapsulation (bundling data and methods while hiding internal state with private fields and public getters/setters), Inheritance (extends), Polymorphism (method overriding and overloading), and Abstraction (abstract classes and interface contracts). public class BankAccount { private final String owner; private double balance; public BankAccount(String owner, double initialBalance) { this.owner = owner; this.balance = Math.max(0, initialBalance); } public void deposit(double amount) { if (amount > 0) { balance += amount; } } public double getBalance() { return balance; } } PRACTICE EXERCISE 3: ENCAPSULATION & INHERITANCE 1. State the diﬀerence between method overloading and method overriding in Java. Create a subclass SavingsAccount extending BankAccount with an interestRate field: CodeLevel Java Notes & Practice Guide Page 3 of 5 Topic 4: Interfaces, Generics & Collections Framework Interfaces define behavioral contracts that classes implement with implements. Generics (<T>) provide compile-time type safety without casting, and the Collections Framework oﬀers dynamic data structures. Collection Type Characteristics & Common..."
      },
      {
        "title": "Collections",
        "body": "HashMap<K, V> Stores key-value pairs; each key maps to at most one value. List<String> tasks = new ArrayList<>(); tasks.add(\"Write unit tests\"); tasks.add(\"Review pull request\"); Map<String, Integer> inventory = new HashMap<>(); inventory.put(\"Keyboard\", 45); PRACTICE EXERCISE 4: GENERICS & COLLECTIONS 1. Why should you avoid raw types like List list = new ArrayList(); in modern Java? Initialize a Map<String, Double> of course grades, add two entries, and retrieve one value: CodeLevel Java Notes & Practice Guide Page 4 of 5 Topic 5: Exception Handling & Clean Resource Management Exceptions represent runtime anomalies that disrupt normal program flow. Checked exceptions (such as IOException) must be declared or caught, whereas unchecked exceptions (subclasses of RuntimeException, like NullPointerException) indicate programming errors. try (BufferedReader reader = Files.newBufferedReader(Path.of(\"data.txt\"))) { String line = reader.readLine(); System.out.println(line); } catch (IOException ex) { System.err.println(\"File read failed: \" + ex.getMessage()); } PRACTICE EXERCISE 5: TRY-CATCH & TRY-WITH-RESOURCES 1. How does try-with-resources automatically manage closable objects even when an exception occurs?"
      },
      {
        "title": "Practice",
        "body": "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5 Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5 Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5"
      }
    ],
    "tips": [
      "Practice Java (Video Course) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "jsquick": {
    "title": "JavaScript (Quick Course) Notes",
    "chapters": [
      {
        "title": "JS Basics",
        "body": "CODELEVEL NOTES • MODERN JAVASCRIPT (ES6+) Complete JavaScript Notes & Practice Guide Variables, scopes, closures, array methods, asynchronous promises/async-await, and exercises after every topic. Topic 1: Variables, Types, Equality & Scope Modern JavaScript uses const (block-scoped, non-reassignable binding) by default and let (block-scoped, reassignable) when values must change. Avoid var due to function scoping and hoisting quirks. Always prefer strict equality (=== and !==) over loose equality (==) to prevent unexpected type coercion. const appName = \"CodeLevel\"; let activeUsers = 120; activeUsers += 15; console.log(5 === \"5\"); // false (strict check) console.log(typeof null); // \"object\" (historical JS quirk) Primitive / Special Type Key Characteristics number / bigint 64-bit IEEE 754 numbers; bigint handles arbitrary-size integers with an n suﬃx. string / boolean / symbol Text (template literals use backticks with ${expr}), logical booleans, and unique keys. undefined vs. null undefined means uninitialized/missing; null is an explicit empty value. PRACTICE EXERCISE 1: VARIABLES & STRICT EQUALITY 1. Why does mutating a property on an object declared with const user = { name: \"Ali\" }; succeed without throwing an error?"
      },
      {
        "title": "Functions & Arrays",
        "body": "Write a template literal expression that prints \"Score: 88%\" using variables const label = \"Score\"; and const pct = 88;: CodeLevel JavaScript Notes & Practice Guide Page 1 of 4 Topic 2: Functions, Closures & Array Methods Functions are first-class citizens in JavaScript. A closure occurs when a function remembers variables from its lexical scope even after the outer function has finished executing. const prices = [100, 250, 400]; const discounted = prices.map((price) => price * 0.9); const expensive = prices.filter((price) => price >= 200); const total = prices.reduce((sum, price) => sum + price, 0); function createCounter() { let count = 0; return () => ++count; } map(): Transforms every element into a new array of equal length. filter(): Returns a new array containing only elements that pass a predicate test. reduce(): Accumulates array elements into a single value (number, object, or array). PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()? Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge,..."
      },
      {
        "title": "DOM",
        "body": "Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from const colors = [\"red\", \"green\", \"blue\"];: Topic 4: Asynchronous JavaScript, Promises & Async/Await JavaScript executes code on a single thread coordinated by the Event Loop, microtask queue, and macrotask queue. Promises represent eventual completion or failure of asynchronous operations, and async/await provides clean sequential syntax. async function loadConfig(url) { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP ${response.status}`); } return await response.json(); } catch (error) { console.error(\"Failed to load config:\", error.message); return null; } } CodeLevel JavaScript Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: PROMISES & ASYNC/AWAIT 1. What are the three possible states of a JavaScript Promise? Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Async & APIs",
        "body": "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      },
      {
        "title": "Mini Projects",
        "body": "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4 Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4"
      }
    ],
    "tips": [
      "Practice JavaScript (Quick Course) concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "datascience": {
    "title": "Data Science Notes",
    "chapters": [
      {
        "title": "Python for Data",
        "body": "CODELEVEL NOTES • DATA SCIENCE & ANALYTICS Complete Data Science Notes & Practice Guide Data wrangling with NumPy & Pandas, exploratory analysis, statistical distributions, model evaluation metrics, and exercises. Topic 1: Data Wrangling with NumPy & Pandas Data Science transforms raw, noisy datasets into actionable insights and predictive models. NumPy provides vectorized n-dimensional arrays, while Pandas oﬀers labeled DataFrame tables for filtering, missing-value imputation, and grouped aggregations. import pandas as pd df = pd.read_csv(\"sales.csv\") df[\"revenue\"] = df[\"revenue\"].fillna(df[\"revenue\"].median()) summary = df.groupby(\"region\", as_index=False)[\"revenue\"].agg([\"count\", \"mean\"]) PRACTICE EXERCISE 1: DATA CLEANING & GROUPING 1. When is filling missing numeric values with the median preferable to filling with the mean? Write Pandas code to filter rows where age >= 18 and compute the average spend per plan_type: Topic 2: Exploratory Data Analysis (EDA) & Distributions EDA uncovers skewness, outliers, and feature correlations before modeling. Center is measured by mean and median; spread is measured by standard deviation (σ) and Interquartile Range (IQR = Q3 − Q1)."
      },
      {
        "title": "Data Cleaning",
        "body": "Outlier Rule: Values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR are flagged as statistical outliers. Causation: Pearson correlation (r in [−1, +1]) measures linear association only, never causal direction. CodeLevel Data Science Notes & Practice Guide Page 1 of 3 PRACTICE EXERCISE 2: STATISTICAL REASONING 1. If a dataset has Q1 = 20 and Q3 = 40, what is the upper outlier fence using the 1.5 × IQR rule? Explain why a strong positive correlation between ice cream sales and swimming pool attendance does not imply causation: Topic 3: Feature Engineering, Data Leakage & Train/Test Splits Always split datasets into training and test sets before fitting scalers, encoders, or imputers. Computing statistics across the full dataset prior to splitting causes data leakage, inflating validation scores artificially. from sklearn.model_selection import train_test_split from sklearn.preprocessing import StandardScaler X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42) scaler = StandardScaler() X_train_scaled = scaler.fit_transform(X_train) X_test_scaled = scaler.transform(X_test) PRACTICE EXERCISE 3: LEAKAGE-FREE PIPELINES 1."
      },
      {
        "title": "Visualization",
        "body": "Why must we call scaler.transform(X_test) instead of scaler.fit_transform(X_test)? Name two encoding methods used to convert categorical text columns into numeric model features: CodeLevel Data Science Notes & Practice Guide Page 2 of 3 Topic 4: Model Evaluation Metrics Choosing the right metric depends on problem type and class balance. Metric Formula & Best Use Case Precision TP ÷ (TP + FP) — critical when false positives are costly (e.g., spam filters). Recall (Sensitivity) TP ÷ (TP + FN) — critical when missing positive cases is dangerous (e.g., disease screening). F1-Score Harmonic mean of Precision and Recall: 2 × (P × R) ÷ (P + R) for imbalanced classes. RMSE Root Mean Squared Error for regression tasks, penalizing large prediction errors heavily."
      },
      {
        "title": "ML Basics",
        "body": "PRACTICE EXERCISE 4: EVALUATING PREDICTIONS 1. Why is raw Accuracy misleading on a fraud dataset where 99.5% of transactions are legitimate? Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3 Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3"
      },
      {
        "title": "Mini Project",
        "body": "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3 Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3 Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3"
      }
    ],
    "tips": [
      "Practice Data Science concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "github": {
    "title": "GitHub Cheat Sheet Notes",
    "chapters": [
      {
        "title": "Git Basics",
        "body": "CODELEVEL NOTES • VERSION CONTROL & COLLABORATION Complete Git & GitHub Notes & Practice Guide Three-tree workflow, branching & merging, pull requests, remote sync, GitHub Actions CI, and terminal exercises. Topic 1: Git Three-Tree Architecture & Core Commits Git tracks project snapshots across three local areas: the Working Directory (edited files), the Staging Area / Index (git add), and the Local Repository (git commit). Always include a .gitignore file to exclude node_modules/, .env secrets, and build artifacts. git init git status git add index.html styles.css git commit -m \"feat: add responsive navigation header\" PRACTICE EXERCISE 1: STAGING & COMMITS 1."
      },
      {
        "title": "Commits & Branches",
        "body": "Why does Git separate git add (staging) from git commit instead of committing every modified file automatically? Write the terminal commands to initialize a repository, stage all files, and create an initial commit: Topic 2: Branching, Merging & Conflict Resolution Branches isolate feature development or bug fixes from the stable main branch. When two branches edit the same lines of a file, Git pauses the merge and inserts conflict markers (<<<<<<<, =======, >>>>>>>) for manual resolution. git switch -c feat/user-profile # make edits and commit git switch main git merge feat/user-profile CodeLevel GitHub Notes & Practice Guide Page 1 of 2 PRACTICE EXERCISE 2: BRANCH WORKFLOW 1."
      },
      {
        "title": "GitHub Setup",
        "body": "What is the diﬀerence between a fast-forward merge and a 3-way merge commit? Write the commands to create and switch to a branch named fix/login-bug, then delete it after merging: Topic 3: Remotes, Pull Requests & GitHub Actions CI GitHub hosts remote repositories for team collaboration via Forks, Pull Requests (PRs), code reviews, and automated GitHub Actions workflows stored under .github/workflows/. git remote add origin https://github.com/user/repo.git git push -u origin feat/user-profile git pull --rebase origin main PRACTICE EXERCISE 3: COLLABORATION & REMOTE SYNC 1. Explain the diﬀerence between git fetch and git pull."
      },
      {
        "title": "Pull Requests",
        "body": "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2 List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2 List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Cheat Sheet",
        "body": "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2 List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2 List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice GitHub Cheat Sheet concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "msqs": {
    "title": "Microsoft On-Campus Questions Notes",
    "chapters": [
      {
        "title": "Aptitude",
        "body": "Microsoft On-Campus Questions Notes Microsoft On-Campus Questions Notes Chapter 1: Aptitude - Practice logical reasoning, number series, and basic quantitative problem Chapter 2: Coding Basics - Revise loops, arrays, strings, functions, and time complexity. Chapter 3: DSA Questions - Understand stack, queue, linked list, trees, and common patterns. Chapter 4: Technical Questions - Prepare OS, DBMS, OOP, and networking fundamentals."
      },
      {
        "title": "Coding Basics",
        "body": "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently."
      },
      {
        "title": "DSA Questions",
        "body": "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently."
      },
      {
        "title": "Technical Questions",
        "body": "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently."
      },
      {
        "title": "HR & Interview",
        "body": "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently. Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently."
      }
    ],
    "tips": [
      "Practice Microsoft On-Campus Questions concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "resume": {
    "title": "Resume Template Notes",
    "chapters": [
      {
        "title": "Resume Basics",
        "body": "Resume Template Notes Resume Template Notes Chapter 1: Resume Basics - A resume should be clear, honest, and usually one page for beginners Chapter 2: Sections and Format - Include contact, summary, skills, projects, education, and exp Chapter 3: Templates - Use clean layout, consistent fonts, and enough white space. Chapter 4: Examples - Write strong bullet points with action verbs and measurable results. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role."
      },
      {
        "title": "Sections & Format",
        "body": "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role."
      },
      {
        "title": "Templates",
        "body": "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role."
      },
      {
        "title": "Examples",
        "body": "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role."
      },
      {
        "title": "Final Check",
        "body": "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role. Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role."
      }
    ],
    "tips": [
      "Practice Resume Template concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  },
  "theory": {
    "title": "Theory Subjects Notes",
    "chapters": [
      {
        "title": "Operating Systems",
        "body": "CODELEVEL NOTES • CORE CONCEPTUAL THEORY Complete Theory Notes & Practice Guide Abstractions, trade-oﬀs & invariants, asymptotic complexity, state & concurrency, and conceptual exercises. Topic 1: Abstraction, Invariants & Trade-Oﬀs Theory distills complex systems into clean mental models so you can reason about behavior before writing or debugging code. An abstraction hides low-level implementation details behind a clear interface, while an invariant is a condition that remains true before and after every valid operation (such as a bank balance never dropping below zero unless overdraft is explicitly enabled). Engineering Trade-Oﬀs: Almost every design decision trades one property for another— such as time vs. memory, simplicity vs. flexibility, or strong consistency vs. lower latency. PRACTICE EXERCISE 1: MENTAL MODELS & INVARIANTS 1. Define a system invariant and give one concrete example from a shopping cart or queue."
      },
      {
        "title": "DBMS",
        "body": "Explain the classic time vs. space trade-oﬀ using caching or precomputation as an example: Topic 2: Algorithmic Complexity (Time & Space Big-O) Asymptotic notation (Big-O) describes how runtime operations or memory usage grow as input size n becomes large, focusing on growth rate rather than hardware speed. O(1) constant time, O(log n) logarithmic (halving search space each step), O(n) linear scan, O(n log n) eﬃcient sorting, and O(n2) nested pair comparisons. Complete Theory Notes & Practice Guide Page 1 of 2 PRACTICE EXERCISE 2: GROWTH RATES 1. Order these growth rates from slowest to fastest growth as n increases: O(n2), O(1), O(n), O(log n). Why does a nested loop over an array of length n generally scale as O(n2)? Topic 3: State, Determinism & Concurrency State is the stored data of a system at a given moment."
      },
      {
        "title": "Computer Networks",
        "body": "Deterministic functions always return the exact same output for identical inputs without hidden side eﬀects, making them easier to test and reason about. When multiple execution paths access shared mutable state concurrently, race conditions can occur without proper synchronization. PRACTICE EXERCISE 3: STATE & RACE CONDITIONS 1. What is a race condition when two threads or async tasks read and write a shared counter simultaneously? State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "OOP Concepts",
        "body": "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2 State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2 State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2"
      },
      {
        "title": "Practice Questions",
        "body": "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2 State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2 State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2"
      }
    ],
    "tips": [
      "Practice Theory Subjects concepts daily.",
      "Review mistakes after each quiz.",
      "Build a small project or solve practice questions."
    ]
  }
};
