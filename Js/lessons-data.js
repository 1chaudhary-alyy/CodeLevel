var LESSONS = {
  "web": [
    { title: "HTML Basics", topics: [
      { title: "HTML Basics: Key Topic 1", body: "WEB DEVELOPMENT FUNDAMENTALS • WORKBOOK Complete HTML5 Reference & Practice Guide Detailed conceptual explanations, syntax structures, and hands-on coding exercises after every module. Topic 1: HTML Document Structure & Anatomy HyperText Markup Language (HTML) is the foundational language used to structure content on the web. Every HTML document consists of nested elements defined by opening and closing tags (e.g., <p>Content</p>), along with self-closing void elements such as <br>, <hr>, and <img>. A valid HTML5 document always begins with a document type declaration followed by the root element, which splits into metadata (<head>) and visible page content (<body>). <!DOCTYPE html> <html lang=\"en\"> <head> <meta charset=\"UTF-8\"> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> <title>My First Web Page</title> </head> <body> <h1>Welcome to HTML5</h1> <p>This...", qs: [
        { q: "What is this topic mainly about? (keyword: html)", answers: ["html", "body", "html basics: key topic 1", "html basics"] },
        { q: "Which level does 'HTML Basics: Key Topic 1' belong to?", answers: ["html basics", "html"] },
        { q: "Type 'body' to confirm the key concept from this topic.", answers: ["body", "html"] },
      ] },
      { title: "HTML Basics: Key Topic 2", body: "Use <h1> once for the main page title, and descend sequentially without skipping levels. For inline emphasis, prefer semantic tags over purely visual ones. <strong> vs. <b>: <strong> indicates high importance (announced with emphasis by screen readers), whereas <b> is purely stylistic bolding. <em> vs. <i>: <em> adds stress emphasis to change sentence meaning; <i> marks technical terms, foreign words, or titles. Lists: Use <ul> for unordered bulleted items, <ol> for numbered sequences, and <dl> (with <dt> and <dd>) for key-value definitions. <article> <h2>Deployment Checklist</h2> <p>Ensure all <strong>environment variables</strong> are verified before release.</p> <ol> <li>Run automated unit tests.</li> <li>Build production bundle.</li> </ol> </article> Complete HTML5 Reference & Practice Guide Page 2 of 6 PRACTICE EXERCISE 2: TEXT & LISTS 1. When should you choose <ol> instead of...", qs: [
        { q: "What is this topic mainly about? (keyword: href)", answers: ["href", "strong", "html basics: key topic 2", "html basics"] },
        { q: "Which level does 'HTML Basics: Key Topic 2' belong to?", answers: ["html basics", "html"] },
        { q: "Type 'strong' to confirm the key concept from this topic.", answers: ["strong", "href"] },
      ] },
      { title: "HTML Basics: Key Topic 3", body: "PRACTICE EXERCISE 3: NAVIGATION & MEDIA 1. Why is the alt attribute critical on every <img> tag even when the image loads properly? Write an anchor tag that wraps an image (banner.jpg) and links to contact.html: Complete HTML5 Reference & Practice Guide Page 3 of 6 Topic 4: Structured Data Tables HTML tables organize tabular data into rows and columns. Never use tables for page layout. Always separate header rows from data rows using <thead> and <tbody>, and add scope=\"col\" or scope=\"row\" to <th> cells so assistive technologies map headers accurately. <table> <thead> <tr> <th scope=\"col\">Course</th> <th scope=\"col\">Duration</th> </tr> </thead> <tbody> <tr> <td>HTML5 Basics</td> <td>2 Weeks</td> </tr> </tbody> </table> PRACTICE EXERCISE 4: BUILDING A TABLE 1. Which attributes allow a table cell to merge horizontally across columns or vertically across rows? Write a complete HTML table...", qs: [
        { q: "What is this topic mainly about? (keyword: table)", answers: ["table", "practice", "html basics: key topic 3", "html basics"] },
        { q: "Which level does 'HTML Basics: Key Topic 3' belong to?", answers: ["html basics", "html"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "table"] },
      ] },
    ] },
    { title: "CSS Styling", topics: [
      { title: "CSS Styling: Key Topic 1", body: "Every form control should be paired with a <label> whose for attribute matches the input's id. <form action=\"/register\" method=\"POST\"> <label for=\"user-email\">Email Address:</label> <input type=\"email\" id=\"user-email\" name=\"email\" required placeholder=\"you@example.com\"> <label for=\"role\">Role:</label> <select id=\"role\" name=\"role\"> <option value=\"student\">Student</option> <option value=\"developer\">Developer</option> </select> <button type=\"submit\">Create Account</button> </form> PRACTICE EXERCISE 5: INTERACTIVE FORM CONTROLS 1. What is the diﬀerence between the id attribute and the name attribute on an <input> element? Write a login form using method=\"POST\" containing a required username field, a password field, and a submit button: Topic 6: Semantic HTML5 Layout Elements Semantic elements clearly describe their meaning to both the browser and the developer, replacing generic <div> soup...", qs: [
        { q: "What is this topic mainly about? (keyword: semantic)", answers: ["semantic", "content", "css styling: key topic 1", "css styling"] },
        { q: "Which level does 'CSS Styling: Key Topic 1' belong to?", answers: ["css styling", "css"] },
        { q: "Type 'content' to confirm the key concept from this topic.", answers: ["content", "semantic"] },
      ] },
      { title: "CSS Styling: Key Topic 2", body: "Topic 1: CSS Syntax, Inclusion Methods & Cascade Cascading Style Sheets (CSS) controls the visual presentation of HTML elements. A CSS rule consists of a selector pointing to the target HTML element and a declaration block wrapped in curly braces containing property-value pairs. Styles can be applied in three ways: Inline (style=\"...\" attribute on an element), Internal (inside a <style> tag in the <head>), and External (linked via <link rel=\"stylesheet\" href=\"styles.css\">, which is the standard best practice). /* External stylesheet rule structure */ h1 { color: #1e1b4b; font-size: 2rem; margin-bottom: 16px; } Cascade Priority Rule Origin & Specificity Weight 1 (Highest) Inline styles directly on an HTML element (style=\"color: red;\") 2 ID selectors (#header) 3 Class selectors (.card), attribute selectors ([type=\"text\"]), and pseudo- classes (:hover) 4 (Lowest) Type/element selectors (p,...", qs: [
        { q: "What is this topic mainly about? (keyword: elements)", answers: ["elements", "selectors", "css styling: key topic 2", "css styling"] },
        { q: "Which level does 'CSS Styling: Key Topic 2' belong to?", answers: ["css styling", "css"] },
        { q: "Type 'selectors' to confirm the key concept from this topic.", answers: ["selectors", "elements"] },
      ] },
      { title: "CSS Styling: Key Topic 3", body: "PRACTICE EXERCISE 2: TARGETING ELEMENTS 1. Explain the diﬀerence between div p and div > p. Write a CSS rule that changes the background color of any <button> with class .primary to #4338ca when hovered: Complete CSS3 Reference & Practice Guide Page 2 of 10 Topic 3: The CSS Box Model & Sizing Units Every HTML element is rendered as a rectangular box comprising four concentric layers from inside out: Content, Padding (inner spacing), Border, and Margin (outer spacing between elements). By default (box-sizing: content-box), adding padding or borders increases an element's total rendered width. Setting box-sizing: border-box; forces width and height to include padding and borders, making layouts predictable. *, *::before, *::after { box-sizing: border-box; } .card { width: 320px; padding: 16px 20px; /* top/bottom 16px, left/right 20px */ border: 1px solid #cbd5e1; margin: 0 auto 24px auto;...", qs: [
        { q: "What is this topic mainly about? (keyword: padding)", answers: ["padding", "width", "css styling: key topic 3", "css styling"] },
        { q: "Which level does 'CSS Styling: Key Topic 3' belong to?", answers: ["css styling", "css"] },
        { q: "Type 'width' to confirm the key concept from this topic.", answers: ["width", "padding"] },
      ] },
    ] },
    { title: "JavaScript", topics: [
      { title: "JavaScript: Key Topic 1", body: "An element has width: 200px, padding: 20px, and border: 5px solid black. Calculate its total rendered width under content-box vs. border-box. Write a CSS rule for class .alert-box with border-box sizing, 15px padding on all sides, a 4px solid left border in #4f46e5, and 20px bottom margin: Complete CSS3 Reference & Practice Guide Page 3 of 10 Topic 4: Typography, Colors & Backgrounds Readable web typography relies on deliberate hierarchy, line height, and contrast. Always specify a fallback font stack ending in a generic family (sans-serif, serif, or monospace). body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 1rem; line-height: 1.6; color: #1e293b; background-color: #f8fafc; } Color Format Syntax Example & Use Case Hexadecimal #4f46e5 (Compact 6-digit RGB hex code for solid brand colors) RGBA rgba(79, 70, 229, 0.15) (RGB with alpha transparency from 0 to...", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "rgba", "javascript: key topic 1", "javascript"] },
        { q: "Which level does 'JavaScript: Key Topic 1' belong to?", answers: ["javascript"] },
        { q: "Type 'rgba' to confirm the key concept from this topic.", answers: ["rgba", "color"] },
      ] },
      { title: "JavaScript: Key Topic 2", body: "Complete CSS3 Reference & Practice Guide Page 4 of 10 .navbar { display: flex; flex-direction: row; justify-content: space-between; /* aligns along main axis */ align-items: center; /* aligns along cross axis */ gap: 16px; /* clean spacing between items */ } justify-content: Controls alignment along the main axis (flex-start, center, flex- end, space-between, space-around). align-items: Controls alignment along the perpendicular cross axis (stretch, center, flex-start, flex-end). flex-wrap: wrap: Allows items to wrap onto multiple lines when container width is exceeded. PRACTICE EXERCISE 5: FLEXBOX ALIGNMENT 1. When flex-direction is changed to column, which axis does justify-content control? Write CSS for a .center-stage container that centers a child element both horizontally and vertically inside a 100vh viewport: Topic 6: CSS Grid & Responsive Media Queries CSS Grid is a...", qs: [
        { q: "What is this topic mainly about? (keyword: grid)", answers: ["grid", "media", "javascript: key topic 2", "javascript"] },
        { q: "Which level does 'JavaScript: Key Topic 2' belong to?", answers: ["javascript"] },
        { q: "Type 'media' to confirm the key concept from this topic.", answers: ["media", "grid"] },
      ] },
      { title: "JavaScript: Key Topic 3", body: "What does the fr unit stand for, and how does grid-template-columns: 1fr 2fr; divide a 600px container (with zero gap)? Write CSS for a .gallery grid with 4 equal columns and a 16px gap that switches to 2 columns on screens 600px wide or smaller: Topic 7: CSS Positioning & Stacking Context (Z-Index) The position property controls how an element is placed in the document flow and how oﬀset properties (top, right, bottom, left) aﬀect its coordinates. Understanding positioning is essential for overlays, sticky headers, tooltips, and badges. Complete CSS3 Reference & Practice Guide Page 6 of 10 Position Value Layout & Reference Behavior static Default flow position; oﬀset properties (top, left, etc.) and z-index have no eﬀect. relative Remains in normal document flow, oﬀset relative to its original position; acts as an anchor for absolute children. absolute Removed from normal flow;...", qs: [
        { q: "What is this topic mainly about? (keyword: position)", answers: ["position", "relative", "javascript: key topic 3", "javascript"] },
        { q: "Which level does 'JavaScript: Key Topic 3' belong to?", answers: ["javascript"] },
        { q: "Type 'relative' to confirm the key concept from this topic.", answers: ["relative", "position"] },
      ] },
    ] },
    { title: "Real Project", topics: [
      { title: "Real Project: Key Topic 1", body: "Timing Functions: ease (natural acceleration/deceleration), linear (constant speed), ease-in-out, and custom cubic-bezier() curves. animation Shorthand: Combines name, duration, timing function, delay, iteration count (infinite), and direction (alternate). PRACTICE EXERCISE 8: MOTION & INTERACTIVITY 1. Why is animating transform: translateX(50px) better for browser performance than animating margin-left: 50px? Write a @keyframes rule named fadeIn that transitions opacity from 0 to 1, and apply it to .modal over 0.4s: Complete CSS3 Reference & Practice Guide Page 8 of 10 Topic 9: CSS Variables (Custom Properties) & Calc() CSS Custom Properties store reusable values (colors, spacing scales, font sizes) directly in CSS. Unlike preprocessor variables, CSS variables live in the DOM, cascade naturally, and can be updated dynamically for dark mode or responsive themes. :root { --brand-primary:...", qs: [
        { q: "What is this topic mainly about? (keyword: var)", answers: ["var", "calc", "real project: key topic 1", "real project"] },
        { q: "Which level does 'Real Project: Key Topic 1' belong to?", answers: ["real project", "real"] },
        { q: "Type 'calc' to confirm the key concept from this topic.", answers: ["calc", "var"] },
      ] },
      { title: "Real Project: Key Topic 2", body: "Define two custom properties (--accent and --gap-size) in :root and use them inside a .banner class with calc(): Complete CSS3 Reference & Practice Guide Page 9 of 10 Topic 10: Specificity Rules, Cascade Layers & Best Practices Mastering CSS architecture prevents style conflicts in large codebases. Specificity is calculated as a three-column tuple (IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo- elements). Avoid using !important except for utility overrides, as it breaks natural cascade debugging. Selector Example Specificity Score (ID, Class, Type) Explanation ul li a (0, 0, 3) Three element selectors only. .nav-list .item a:hover (0, 3, 1) Two classes + one pseudo-class + one element. #main-header .logo (1, 1, 0) One ID + one class (beats any number of classes alone). PRACTICE EXERCISE 10: CAPSTONE DEBUGGING & ARCHITECTURE 1. Calculate the specificity tuple (ID, Class, Type)...", qs: [
        { q: "What is this topic mainly about? (keyword: specificity)", answers: ["specificity", "class", "real project: key topic 2", "real project"] },
        { q: "Which level does 'Real Project: Key Topic 2' belong to?", answers: ["real project", "real"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "specificity"] },
      ] },
      { title: "Real Project: Key Topic 3", body: "Topic 1: Variables, Types, Equality & Scope Modern JavaScript uses const (block-scoped, non-reassignable binding) by default and let (block-scoped, reassignable) when values must change. Avoid var due to function scoping and hoisting quirks. Always prefer strict equality (=== and !==) over loose equality (==) to prevent unexpected type coercion. const appName = \"CodeLevel\"; let activeUsers = 120; activeUsers += 15; console.log(5 === \"5\"); // false (strict check) console.log(typeof null); // \"object\" (historical JS quirk) Primitive / Special Type Key Characteristics number / bigint 64-bit IEEE 754 numbers; bigint handles arbitrary-size integers with an n suﬃx. string / boolean / symbol Text (template literals use backticks with ${expr}), logical booleans, and unique keys. undefined vs. null undefined means uninitialized/missing; null is an explicit empty value. PRACTICE EXERCISE 1:...", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "price", "real project: key topic 3", "real project"] },
        { q: "Which level does 'Real Project: Key Topic 3' belong to?", answers: ["real project", "real"] },
        { q: "Type 'price' to confirm the key concept from this topic.", answers: ["price", "const"] },
      ] },
    ] },
    { title: "Hosting & Portfolio", topics: [
      { title: "Hosting & Portfolio: Key Topic 1", body: "PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()? Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge, or gather arguments. const profile = { username: \"dev_k\", role: \"mentor\", level: 4 }; const { username, role } = profile; const updatedProfile = { ...profile, level: 5 }; function sumAll(...numbers) { return numbers.reduce((acc, n) => acc + n, 0); } PRACTICE EXERCISE 3: DESTRUCTURING & SPREAD 1. Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from...", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "await", "hosting & portfolio: key topic 1", "hosting & portfolio"] },
        { q: "Which level does 'Hosting & Portfolio: Key Topic 1' belong to?", answers: ["hosting & portfolio", "hosting"] },
        { q: "Type 'await' to confirm the key concept from this topic.", answers: ["await", "const"] },
      ] },
      { title: "Hosting & Portfolio: Key Topic 2", body: "What are the three possible states of a JavaScript Promise? Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "promise", "hosting & portfolio: key topic 2", "hosting & portfolio"] },
        { q: "Which level does 'Hosting & Portfolio: Key Topic 2' belong to?", answers: ["hosting & portfolio", "hosting"] },
        { q: "Type 'promise' to confirm the key concept from this topic.", answers: ["promise", "javascript"] },
      ] },
      { title: "Hosting & Portfolio: Key Topic 3", body: "What are the three possible states of a JavaScript Promise? Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "promise", "hosting & portfolio: key topic 3", "hosting & portfolio"] },
        { q: "Which level does 'Hosting & Portfolio: Key Topic 3' belong to?", answers: ["hosting & portfolio", "hosting"] },
        { q: "Type 'promise' to confirm the key concept from this topic.", answers: ["promise", "javascript"] },
      ] },
    ] },
  ],
  "ai": [
    { title: "AI Basics", topics: [
      { title: "AI Basics: Key Topic 1", body: "CODELEVEL NOTES • ARTIFICIAL INTELLIGENCE & LLMS Complete AI Notes & Practice Guide Machine learning paradigms, neural networks, transformers, prompt engineering, RAG pipelines, and practice exercises. Topic 1: AI, Machine Learning & Deep Learning Hierarchy Artificial Intelligence (AI) encompasses systems capable of performing tasks requiring human-like reasoning.", qs: [
        { q: "What is this topic mainly about? (keyword: artificial)", answers: ["artificial", "intelligence", "ai basics: key topic 1", "ai basics"] },
        { q: "Which level does 'AI Basics: Key Topic 1' belong to?", answers: ["ai basics", "ai"] },
        { q: "Type 'intelligence' to confirm the key concept from this topic.", answers: ["intelligence", "artificial"] },
      ] },
      { title: "AI Basics: Key Topic 2", body: "Machine Learning (ML) learns statistical patterns from data without explicit rule programming, while Deep Learning (DL) uses multi-layer artificial neural networks to learn hierarchical representations. Learning Paradigm Training Data & Use Cases Supervised Learning Trained on labeled input-output pairs (classification, regression, spam detection).", qs: [
        { q: "What is this topic mainly about? (keyword: data)", answers: ["data", "artificial", "ai basics: key topic 2", "ai basics"] },
        { q: "Which level does 'AI Basics: Key Topic 2' belong to?", answers: ["ai basics", "ai"] },
        { q: "Type 'artificial' to confirm the key concept from this topic.", answers: ["artificial", "data"] },
      ] },
      { title: "AI Basics: Key Topic 3", body: "Unsupervised Learning Discovers hidden structure in unlabeled data (clustering, dimensionality reduction, anomaly detection). Reinforcement Learning An agent learns optimal policies by interacting with an environment and maximizing reward signals.", qs: [
        { q: "What is this topic mainly about? (keyword: agent)", answers: ["agent", "anomaly", "ai basics: key topic 3", "ai basics"] },
        { q: "Which level does 'AI Basics: Key Topic 3' belong to?", answers: ["ai basics", "ai"] },
        { q: "Type 'anomaly' to confirm the key concept from this topic.", answers: ["anomaly", "agent"] },
      ] },
    ] },
    { title: "ChatGPT Prompts", topics: [
      { title: "ChatGPT Prompts: Key Topic 1", body: "PRACTICE EXERCISE 1: ML PARADIGMS & GENERALIZATION 1. What is the diﬀerence between overfitting and underfitting in a trained ML model?", qs: [
        { q: "What is this topic mainly about? (keyword: erence)", answers: ["erence", "exercise", "chatgpt prompts: key topic 1", "chatgpt prompts"] },
        { q: "Which level does 'ChatGPT Prompts: Key Topic 1' belong to?", answers: ["chatgpt prompts", "chatgpt"] },
        { q: "Type 'exercise' to confirm the key concept from this topic.", answers: ["exercise", "erence"] },
      ] },
      { title: "ChatGPT Prompts: Key Topic 2", body: "Classify each task as Supervised, Unsupervised, or Reinforcement Learning: (a) Grouping shoppers by purchase behavior, (b) Predicting house prices from square footage: Topic 2: Large Language Models (LLMs), Tokens & Transformers Modern generative AI relies on the Transformer architecture and its self-attention mechanism, which weighs relationships between all tokens in a sequence simultaneously. Text is split into subword units called tokens, and models predict the probability distribution of the next token autoregressively.", qs: [
        { q: "What is this topic mainly about? (keyword: tokens)", answers: ["tokens", "models", "chatgpt prompts: key topic 2", "chatgpt prompts"] },
        { q: "Which level does 'ChatGPT Prompts: Key Topic 2' belong to?", answers: ["chatgpt prompts", "chatgpt"] },
        { q: "Type 'models' to confirm the key concept from this topic.", answers: ["models", "tokens"] },
      ] },
      { title: "ChatGPT Prompts: Key Topic 3", body: "CodeLevel AI Notes & Practice Guide Page 1 of 2 Context Window: Maximum number of input + output tokens a model can attend to in a single pass. Temperature: Controls sampling randomness (low values near 0.0–0.2 yield deterministic factual outputs; higher values increase creativity).", qs: [
        { q: "What is this topic mainly about? (keyword: values)", answers: ["values", "attend", "chatgpt prompts: key topic 3", "chatgpt prompts"] },
        { q: "Which level does 'ChatGPT Prompts: Key Topic 3' belong to?", answers: ["chatgpt prompts", "chatgpt"] },
        { q: "Type 'attend' to confirm the key concept from this topic.", answers: ["attend", "values"] },
      ] },
    ] },
    { title: "AI for Content", topics: [
      { title: "AI for Content: Key Topic 1", body: "PRACTICE EXERCISE 2: LLM MECHANICS 1. Why does setting temperature = 0 make sense when extracting structured JSON from an LLM?", qs: [
        { q: "What is this topic mainly about? (keyword: llm)", answers: ["llm", "does", "ai for content: key topic 1", "ai for content"] },
        { q: "Which level does 'AI for Content: Key Topic 1' belong to?", answers: ["ai for content", "ai"] },
        { q: "Type 'does' to confirm the key concept from this topic.", answers: ["does", "llm"] },
      ] },
      { title: "AI for Content: Key Topic 2", body: "Explain why LLMs can produce plausible-sounding false statements (hallucinations) when asked about private or post-cutoﬀ facts: Topic 3: Prompt Engineering & Retrieval-Augmented Generation (RAG) Prompt Engineering guides model reasoning via clear system instructions, constraints, few- shot examples, and chain-of-thought decomposition. To ground responses in private or up- to-date knowledge without retraining weights, RAG retrieves relevant document chunks via vector embeddings and injects them into the prompt context.", qs: [
        { q: "What is this topic mainly about? (keyword: prompt)", answers: ["prompt", "engineering", "ai for content: key topic 2", "ai for content"] },
        { q: "Which level does 'AI for Content: Key Topic 2' belong to?", answers: ["ai for content", "ai"] },
        { q: "Type 'engineering' to confirm the key concept from this topic.", answers: ["engineering", "prompt"] },
      ] },
      { title: "AI for Content: Key Topic 3", body: "System: You are a precise code reviewer. Return JSON only with keys \"issues\" and \"severity\".", qs: [
        { q: "What is this topic mainly about? (keyword: code)", answers: ["code", "issues", "ai for content: key topic 3", "ai for content"] },
        { q: "Which level does 'AI for Content: Key Topic 3' belong to?", answers: ["ai for content", "ai"] },
        { q: "Type 'issues' to confirm the key concept from this topic.", answers: ["issues", "code"] },
      ] },
    ] },
    { title: "AI for Business", topics: [
      { title: "AI for Business: Key Topic 1", body: "Context: [Retrieved company style guide chunk] User: Review the following pull request snippet... PRACTICE EXERCISE 3: PROMPTING & RAG ARCHITECTURE 1.", qs: [
        { q: "What is this topic mainly about? (keyword: architecture)", answers: ["architecture", "chunk", "ai for business: key topic 1", "ai for business"] },
        { q: "Which level does 'AI for Business: Key Topic 1' belong to?", answers: ["ai for business", "ai"] },
        { q: "Type 'chunk' to confirm the key concept from this topic.", answers: ["chunk", "architecture"] },
      ] },
      { title: "AI for Business: Key Topic 2", body: "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: account)", answers: ["account", "billing", "ai for business: key topic 2", "ai for business"] },
        { q: "Which level does 'AI for Business: Key Topic 2' belong to?", answers: ["ai for business", "ai"] },
        { q: "Type 'billing' to confirm the key concept from this topic.", answers: ["billing", "account"] },
      ] },
      { title: "AI for Business: Key Topic 3", body: "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: account)", answers: ["account", "billing", "ai for business: key topic 3", "ai for business"] },
        { q: "Which level does 'AI for Business: Key Topic 3' belong to?", answers: ["ai for business", "ai"] },
        { q: "Type 'billing' to confirm the key concept from this topic.", answers: ["billing", "account"] },
      ] },
    ] },
    { title: "Earning with AI", topics: [
      { title: "Earning with AI: Key Topic 1", body: "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: account)", answers: ["account", "billing", "earning with ai: key topic 1", "earning with ai"] },
        { q: "Which level does 'Earning with AI: Key Topic 1' belong to?", answers: ["earning with ai", "earning"] },
        { q: "Type 'billing' to confirm the key concept from this topic.", answers: ["billing", "account"] },
      ] },
      { title: "Earning with AI: Key Topic 2", body: "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: account)", answers: ["account", "billing", "earning with ai: key topic 2", "earning with ai"] },
        { q: "Which level does 'Earning with AI: Key Topic 2' belong to?", answers: ["earning with ai", "earning"] },
        { q: "Type 'billing' to confirm the key concept from this topic.", answers: ["billing", "account"] },
      ] },
      { title: "Earning with AI: Key Topic 3", body: "Outline the three core stages of a standard Retrieval-Augmented Generation (RAG) query pipeline. Write a structured few-shot prompt that classifies customer support tickets into Billing, Technical, or Account: CodeLevel AI Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: account)", answers: ["account", "billing", "earning with ai: key topic 3", "earning with ai"] },
        { q: "Which level does 'Earning with AI: Key Topic 3' belong to?", answers: ["earning with ai", "earning"] },
        { q: "Type 'billing' to confirm the key concept from this topic.", answers: ["billing", "account"] },
      ] },
    ] },
  ],
  "javascript": [
    { title: "JS Basics", topics: [
      { title: "JS Basics: Key Topic 1", body: "CODELEVEL NOTES • MODERN JAVASCRIPT (ES6+) Complete JavaScript Notes & Practice Guide Variables, scopes, closures, array methods, asynchronous promises/async-await, and exercises after every topic. Topic 1: Variables, Types, Equality & Scope Modern JavaScript uses const (block-scoped, non-reassignable binding) by default and let (block-scoped, reassignable) when values must change.", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "block-scoped", "js basics: key topic 1", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 1' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'block-scoped' to confirm the key concept from this topic.", answers: ["block-scoped", "javascript"] },
      ] },
      { title: "JS Basics: Key Topic 2", body: "Avoid var due to function scoping and hoisting quirks. Always prefer strict equality (=== and !==) over loose equality (==) to prevent unexpected type coercion. const appName = \"CodeLevel\"; let activeUsers = 120; activeUsers += 15; console.log(5 === \"5\"); // false (strict check) console.log(typeof null); // \"object\" (historical JS quirk) Primitive / Special Type Key Characteristics number / bigint 64-bit IEEE 754 numbers; bigint handles arbitrary-size integers with an n suﬃx. string / boolean / symbol Text (template literals use backticks with ${expr}), logical booleans, and unique keys. undefined vs. null undefined means uninitialized/missing; null is an explicit empty value.", qs: [
        { q: "What is this topic mainly about? (keyword: null)", answers: ["null", "activeusers", "js basics: key topic 2", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 2' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'activeusers' to confirm the key concept from this topic.", answers: ["activeusers", "null"] },
      ] },
      { title: "JS Basics: Key Topic 3", body: "PRACTICE EXERCISE 1: VARIABLES & STRICT EQUALITY 1. Why does mutating a property on an object declared with const user = { name: \"Ali\" }; succeed without throwing an error?", qs: [
        { q: "What is this topic mainly about? (keyword: ali)", answers: ["ali", "const", "js basics: key topic 3", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 3' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'const' to confirm the key concept from this topic.", answers: ["const", "ali"] },
      ] },
    ] },
    { title: "Functions & Arrays", topics: [
      { title: "Functions & Arrays: Key Topic 1", body: "Write a template literal expression that prints \"Score: 88%\" using variables const label = \"Score\"; and const pct = 88;: CodeLevel JavaScript Notes & Practice Guide Page 1 of 4 Topic 2: Functions, Closures & Array Methods Functions are first-class citizens in JavaScript. A closure occurs when a function remembers variables from its lexical scope even after the outer function has finished executing. const prices = [100, 250, 400]; const discounted = prices.map((price) => price * 0.9); const expensive = prices.filter((price) => price >= 200); const total = prices.reduce((sum, price) => sum + price, 0); function createCounter() { let count = 0; return () => ++count; } map(): Transforms every element into a new array of equal length. filter(): Returns a new array containing only elements that pass a predicate test. reduce(): Accumulates array elements into a single value (number, object, or...", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "price", "functions & arrays: key topic 1", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 1' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'price' to confirm the key concept from this topic.", answers: ["price", "const"] },
      ] },
      { title: "Functions & Arrays: Key Topic 2", body: "PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()?", qs: [
        { q: "What is this topic mainly about? (keyword: array)", answers: ["array", "erence", "functions & arrays: key topic 2", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 2' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'erence' to confirm the key concept from this topic.", answers: ["erence", "array"] },
      ] },
      { title: "Functions & Arrays: Key Topic 3", body: "Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge, or gather arguments. const profile = { username: \"dev_k\", role: \"mentor\", level: 4 }; const { username, role } = profile; const updatedProfile = { ...profile, level: 5 }; function sumAll(...numbers) { return numbers.reduce((acc, n) => acc + n, 0); } PRACTICE EXERCISE 3: DESTRUCTURING & SPREAD 1.", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "destructuring", "functions & arrays: key topic 3", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 3' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'destructuring' to confirm the key concept from this topic.", answers: ["destructuring", "const"] },
      ] },
    ] },
    { title: "DOM & Events", topics: [
      { title: "DOM & Events: Key Topic 1", body: "Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from const colors = [\"red\", \"green\", \"blue\"];: Topic 4: Asynchronous JavaScript, Promises & Async/Await JavaScript executes code on a single thread coordinated by the Event Loop, microtask queue, and macrotask queue.", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "queue", "dom & events: key topic 1", "dom & events"] },
        { q: "Which level does 'DOM & Events: Key Topic 1' belong to?", answers: ["dom & events", "dom"] },
        { q: "Type 'queue' to confirm the key concept from this topic.", answers: ["queue", "javascript"] },
      ] },
      { title: "DOM & Events: Key Topic 2", body: "Promises represent eventual completion or failure of asynchronous operations, and async/await provides clean sequential syntax. async function loadConfig(url) { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP ${response.status}`); } return await response.json(); } catch (error) { console.error(\"Failed to load config:\", error.message); return null; } } CodeLevel JavaScript Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: PROMISES & ASYNC/AWAIT 1. What are the three possible states of a JavaScript Promise?", qs: [
        { q: "What is this topic mainly about? (keyword: await)", answers: ["await", "async", "dom & events: key topic 2", "dom & events"] },
        { q: "Which level does 'DOM & Events: Key Topic 2' belong to?", answers: ["dom & events", "dom"] },
        { q: "Type 'async' to confirm the key concept from this topic.", answers: ["async", "await"] },
      ] },
      { title: "DOM & Events: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "dom & events: key topic 3", "dom & events"] },
        { q: "Which level does 'DOM & Events: Key Topic 3' belong to?", answers: ["dom & events", "dom"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
    { title: "Async & APIs", topics: [
      { title: "Async & APIs: Key Topic 1", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 1", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 1' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Async & APIs: Key Topic 2", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 2", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 2' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Async & APIs: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 3", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 3' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
  ],
  "geo": [
    { title: "GEO Basics", topics: [
      { title: "GEO Basics: Key Topic 1", body: "CODELEVEL NOTES • GENERATIVE ENGINE OPTIMIZATION (GEO) Complete GEO Notes & Practice Guide Optimizing content for AI search engines, LLM citations, entity authority, verifiable statistics, and exercises. Topic 1: What Is Generative Engine Optimization (GEO)?", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "engine", "geo basics: key topic 1", "geo basics"] },
        { q: "Which level does 'GEO Basics: Key Topic 1' belong to?", answers: ["geo basics", "geo"] },
        { q: "Type 'engine' to confirm the key concept from this topic.", answers: ["engine", "geo"] },
      ] },
      { title: "GEO Basics: Key Topic 2", body: "Generative Engine Optimization (GEO) is the discipline of structuring and publishing authoritative content so generative AI engines (such as AI Overviews, ChatGPT Search, Perplexity, and Copilot) retrieve, synthesize, and cite your brand inside synthesized answers. GEO Output Surface SEO competes for ranked links; GEO competes for inline citations and brand mentions inside synthesized paragraphs.", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "brand", "geo basics: key topic 2", "geo basics"] },
        { q: "Which level does 'GEO Basics: Key Topic 2' belong to?", answers: ["geo basics", "geo"] },
        { q: "Type 'brand' to confirm the key concept from this topic.", answers: ["brand", "geo"] },
      ] },
      { title: "GEO Basics: Key Topic 3", body: "Retrieval Mechanism GEO relies on semantic vector similarity, RAG chunking, and verifiable factual density rather than keyword repetition. Trust Signals Original benchmarks, named experts, primary citations, and clear entity relationships drive AI attribution.", qs: [
        { q: "What is this topic mainly about? (keyword: attribution)", answers: ["attribution", "benchmarks", "geo basics: key topic 3", "geo basics"] },
        { q: "Which level does 'GEO Basics: Key Topic 3' belong to?", answers: ["geo basics", "geo"] },
        { q: "Type 'benchmarks' to confirm the key concept from this topic.", answers: ["benchmarks", "attribution"] },
      ] },
    ] },
    { title: "How AI Finds Sources", topics: [
      { title: "How AI Finds Sources: Key Topic 1", body: "PRACTICE EXERCISE 1: AI SEARCH RETRIEVAL 1. Why does keyword stuﬃng hurt visibility in generative AI search engines compared to clear factual statements?", qs: [
        { q: "What is this topic mainly about? (keyword: search)", answers: ["search", "clear", "how ai finds sources: key topic 1", "how ai finds sources"] },
        { q: "Which level does 'How AI Finds Sources: Key Topic 1' belong to?", answers: ["how ai finds sources", "how"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "search"] },
      ] },
      { title: "How AI Finds Sources: Key Topic 2", body: "List three content signals that increase the likelihood of an LLM citing your article as a source: Topic 2: Citation-Worthy Content & Self-Contained Chunks AI retrieval pipelines split webpages into passages (chunks). Sections written as clear, self- contained claims supported by concrete numbers, authoritative quotes, and explicit definitions are far more likely to be quoted accurately.", qs: [
        { q: "What is this topic mainly about? (keyword: chunks)", answers: ["chunks", "content", "how ai finds sources: key topic 2", "how ai finds sources"] },
        { q: "Which level does 'How AI Finds Sources: Key Topic 2' belong to?", answers: ["how ai finds sources", "how"] },
        { q: "Type 'content' to confirm the key concept from this topic.", answers: ["content", "chunks"] },
      ] },
      { title: "How AI Finds Sources: Key Topic 3", body: "CodeLevel GEO Notes & Practice Guide Page 1 of 2 Fact & Statistic Density: Replace vague claims (\"pages load much faster\") with verifiable metrics and methodology. Entity Clarity: State full product, standard, and organization names explicitly so embeddings map relationships unambiguously.", qs: [
        { q: "What is this topic mainly about? (keyword: claims)", answers: ["claims", "clarity", "how ai finds sources: key topic 3", "how ai finds sources"] },
        { q: "Which level does 'How AI Finds Sources: Key Topic 3' belong to?", answers: ["how ai finds sources", "how"] },
        { q: "Type 'clarity' to confirm the key concept from this topic.", answers: ["clarity", "claims"] },
      ] },
    ] },
    { title: "Content for AI", topics: [
      { title: "Content for AI: Key Topic 1", body: "PRACTICE EXERCISE 2: REWRITING FOR AI CITATIONS 1. Why is a self-contained paragraph better for RAG retrieval than a paragraph relying heavily on pronouns like \"it\" or \"this tool\"?", qs: [
        { q: "What is this topic mainly about? (keyword: paragraph)", answers: ["paragraph", "better", "content for ai: key topic 1", "content for ai"] },
        { q: "Which level does 'Content for AI: Key Topic 1' belong to?", answers: ["content for ai", "content"] },
        { q: "Type 'better' to confirm the key concept from this topic.", answers: ["better", "paragraph"] },
      ] },
      { title: "Content for AI: Key Topic 2", body: "Rewrite this vague sentence into a high-trust, citation-ready GEO statement: \"Our database tool makes queries super fast for big apps.\" Topic 3: Technical AI Crawler Access & Brand Co-Occurrence Ensure AI search crawlers can access public documentation without heavy client-side JavaScript rendering blocks. Build oﬀ-site entity co-occurrence by earning mentions alongside core category terms on trusted industry publications, GitHub repositories, and community discussions.", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "co-occurrence", "content for ai: key topic 2", "content for ai"] },
        { q: "Which level does 'Content for AI: Key Topic 2' belong to?", answers: ["content for ai", "content"] },
        { q: "Type 'co-occurrence' to confirm the key concept from this topic.", answers: ["co-occurrence", "access"] },
      ] },
      { title: "Content for AI: Key Topic 3", body: "PRACTICE EXERCISE 3: GEO AUDIT CHECKLIST 1. How does server-side rendering (SSR) or static HTML improve visibility for both traditional crawlers and AI retrieval bots?", qs: [
        { q: "What is this topic mainly about? (keyword: audit)", answers: ["audit", "both", "content for ai: key topic 3", "content for ai"] },
        { q: "Which level does 'Content for AI: Key Topic 3' belong to?", answers: ["content for ai", "content"] },
        { q: "Type 'both' to confirm the key concept from this topic.", answers: ["both", "audit"] },
      ] },
    ] },
    { title: "Brand & Citations", topics: [
      { title: "Brand & Citations: Key Topic 1", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "brand & citations: key topic 1", "brand & citations"] },
        { q: "Which level does 'Brand & Citations: Key Topic 1' belong to?", answers: ["brand & citations", "brand"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
      { title: "Brand & Citations: Key Topic 2", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "brand & citations: key topic 2", "brand & citations"] },
        { q: "Which level does 'Brand & Citations: Key Topic 2' belong to?", answers: ["brand & citations", "brand"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
      { title: "Brand & Citations: Key Topic 3", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "brand & citations: key topic 3", "brand & citations"] },
        { q: "Which level does 'Brand & Citations: Key Topic 3' belong to?", answers: ["brand & citations", "brand"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
    ] },
    { title: "GEO Project", topics: [
      { title: "GEO Project: Key Topic 1", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "geo project: key topic 1", "geo project"] },
        { q: "Which level does 'GEO Project: Key Topic 1' belong to?", answers: ["geo project", "geo"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
      { title: "GEO Project: Key Topic 2", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "geo project: key topic 2", "geo project"] },
        { q: "Which level does 'GEO Project: Key Topic 2' belong to?", answers: ["geo project", "geo"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
      { title: "GEO Project: Key Topic 3", body: "Create a 4-point GEO optimization checklist for publishing a technical benchmark report: CodeLevel GEO Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: geo)", answers: ["geo", "benchmark", "geo project: key topic 3", "geo project"] },
        { q: "Which level does 'GEO Project: Key Topic 3' belong to?", answers: ["geo project", "geo"] },
        { q: "Type 'benchmark' to confirm the key concept from this topic.", answers: ["benchmark", "geo"] },
      ] },
    ] },
  ],
  "freelance": [
    { title: "Freelancing Basics", topics: [
      { title: "Freelancing Basics: Key Topic 1", body: "CODELEVEL NOTES • INDEPENDENT CONSULTING & FREELANCING Complete Freelancing Notes & Practice Guide Niche positioning, winning proposals, value-based pricing, scope management, client communication, and exercises. Topic 1: Niche Positioning & Proof-of-Work Portfolios Generalists compete on price, whereas specialists compete on outcomes.", qs: [
        { q: "What is this topic mainly about? (keyword: compete)", answers: ["compete", "freelancing", "freelancing basics: key topic 1", "freelancing basics"] },
        { q: "Which level does 'Freelancing Basics: Key Topic 1' belong to?", answers: ["freelancing basics", "freelancing"] },
        { q: "Type 'freelancing' to confirm the key concept from this topic.", answers: ["freelancing", "compete"] },
      ] },
      { title: "Freelancing Basics: Key Topic 2", body: "Define a focused Service Niche (e.g., \"Next.js & Tailwind landing pages for SaaS startups\") backed by 3–4 deep case studies showing the problem, technical solution, and measurable result. Profile Headline Formula: [Role / Skill] helping [Target Client] achieve [Specific Outcome].", qs: [
        { q: "What is this topic mainly about? (keyword: achieve)", answers: ["achieve", "backed", "freelancing basics: key topic 2", "freelancing basics"] },
        { q: "Which level does 'Freelancing Basics: Key Topic 2' belong to?", answers: ["freelancing basics", "freelancing"] },
        { q: "Type 'backed' to confirm the key concept from this topic.", answers: ["backed", "achieve"] },
      ] },
      { title: "Freelancing Basics: Key Topic 3", body: "Case Study Structure: Context → Bottleneck → Execution → Quantified Result (speed, conversions, hours saved). PRACTICE EXERCISE 1: POSITIONING & OFFER DESIGN 1.", qs: [
        { q: "What is this topic mainly about? (keyword: bottleneck)", answers: ["bottleneck", "case", "freelancing basics: key topic 3", "freelancing basics"] },
        { q: "Which level does 'Freelancing Basics: Key Topic 3' belong to?", answers: ["freelancing basics", "freelancing"] },
        { q: "Type 'case' to confirm the key concept from this topic.", answers: ["case", "bottleneck"] },
      ] },
    ] },
    { title: "Profile & Gig", topics: [
      { title: "Profile & Gig: Key Topic 1", body: "Why does specializing in a specific client industry or tech stack allow higher rates than oﬀering \"all web services\"? Write a clear 1-line freelance profile headline tailored to your strongest technical skill: Topic 2: Writing High-Converting Client Proposals Clients rarely read generic copy-paste templates.", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "all", "profile & gig: key topic 1", "profile & gig"] },
        { q: "Which level does 'Profile & Gig: Key Topic 1' belong to?", answers: ["profile & gig", "profile"] },
        { q: "Type 'all' to confirm the key concept from this topic.", answers: ["all", "client"] },
      ] },
      { title: "Profile & Gig: Key Topic 2", body: "Strong proposals open by addressing the client's exact problem in the first two lines, demonstrate relevant proof, outline a clear execution plan, and close with a low-friction question. Proposal Section Purpose & Best Practice 1.", qs: [
        { q: "What is this topic mainly about? (keyword: addressing)", answers: ["addressing", "best", "profile & gig: key topic 2", "profile & gig"] },
        { q: "Which level does 'Profile & Gig: Key Topic 2' belong to?", answers: ["profile & gig", "profile"] },
        { q: "Type 'best' to confirm the key concept from this topic.", answers: ["best", "addressing"] },
      ] },
      { title: "Profile & Gig: Key Topic 3", body: "Problem Hook Mirror the client's goal or pain point immediately (skip \"Dear Sir, I have 5 years experience\"). CodeLevel Freelancing Notes & Practice Guide Page 1 of 2 Proposal Section Purpose & Best Practice 2.", qs: [
        { q: "What is this topic mainly about? (keyword: practice)", answers: ["practice", "best", "profile & gig: key topic 3", "profile & gig"] },
        { q: "Which level does 'Profile & Gig: Key Topic 3' belong to?", answers: ["profile & gig", "profile"] },
        { q: "Type 'best' to confirm the key concept from this topic.", answers: ["best", "practice"] },
      ] },
    ] },
    { title: "Finding Clients", topics: [
      { title: "Finding Clients: Key Topic 1", body: "Relevant Proof Share 1–2 directly matching links or outcomes from similar past projects. Action Roadmap Break delivery into 2–3 clear milestones with realistic turnaround timelines.", qs: [
        { q: "What is this topic mainly about? (keyword: action)", answers: ["action", "break", "finding clients: key topic 1", "finding clients"] },
        { q: "Which level does 'Finding Clients: Key Topic 1' belong to?", answers: ["finding clients", "finding"] },
        { q: "Type 'break' to confirm the key concept from this topic.", answers: ["break", "action"] },
      ] },
      { title: "Finding Clients: Key Topic 2", body: "Next-Step CTA Ask a specific diagnostic question to invite a reply or 10-minute discovery call. PRACTICE EXERCISE 2: PROPOSAL DRAFTING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: ask)", answers: ["ask", "call", "finding clients: key topic 2", "finding clients"] },
        { q: "Which level does 'Finding Clients: Key Topic 2' belong to?", answers: ["finding clients", "finding"] },
        { q: "Type 'call' to confirm the key concept from this topic.", answers: ["call", "ask"] },
      ] },
      { title: "Finding Clients: Key Topic 3", body: "What is the biggest mistake freelancers make in the opening two sentences of a cover letter? Draft a 4-sentence opening hook and milestone outline for a client needing a slow WordPress site migrated to static HTML/Tailwind: Topic 3: Pricing Models & Scope Creep Protection Choose pricing models aligned with project clarity: Hourly (for ongoing maintenance or open- ended debugging), Fixed-Milestone (for well-defined deliverables with upfront deposit), and Retainers (predictable monthly recurring support).", qs: [
        { q: "What is this topic mainly about? (keyword: models)", answers: ["models", "opening", "finding clients: key topic 3", "finding clients"] },
        { q: "Which level does 'Finding Clients: Key Topic 3' belong to?", answers: ["finding clients", "finding"] },
        { q: "Type 'opening' to confirm the key concept from this topic.", answers: ["opening", "models"] },
      ] },
    ] },
    { title: "Delivering Work", topics: [
      { title: "Delivering Work: Key Topic 1", body: "Preventing Scope Creep: Document exact deliverables, revision limits (e.g., 2 rounds), and out-of-scope change-order rates in a written Statement of Work (SOW) before starting. PRACTICE EXERCISE 3: PRICING & SCOPE BOUNDARIES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: scope)", answers: ["scope", "boundaries", "delivering work: key topic 1", "delivering work"] },
        { q: "Which level does 'Delivering Work: Key Topic 1' belong to?", answers: ["delivering work", "delivering"] },
        { q: "Type 'boundaries' to confirm the key concept from this topic.", answers: ["boundaries", "scope"] },
      ] },
      { title: "Delivering Work: Key Topic 2", body: "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "extra", "delivering work: key topic 2", "delivering work"] },
        { q: "Which level does 'Delivering Work: Key Topic 2' belong to?", answers: ["delivering work", "delivering"] },
        { q: "Type 'extra' to confirm the key concept from this topic.", answers: ["extra", "client"] },
      ] },
      { title: "Delivering Work: Key Topic 3", body: "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "extra", "delivering work: key topic 3", "delivering work"] },
        { q: "Which level does 'Delivering Work: Key Topic 3' belong to?", answers: ["delivering work", "delivering"] },
        { q: "Type 'extra' to confirm the key concept from this topic.", answers: ["extra", "client"] },
      ] },
    ] },
    { title: "Growing Income", topics: [
      { title: "Growing Income: Key Topic 1", body: "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "extra", "growing income: key topic 1", "growing income"] },
        { q: "Which level does 'Growing Income: Key Topic 1' belong to?", answers: ["growing income", "growing"] },
        { q: "Type 'extra' to confirm the key concept from this topic.", answers: ["extra", "client"] },
      ] },
      { title: "Growing Income: Key Topic 2", body: "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "extra", "growing income: key topic 2", "growing income"] },
        { q: "Which level does 'Growing Income: Key Topic 2' belong to?", answers: ["growing income", "growing"] },
        { q: "Type 'extra' to confirm the key concept from this topic.", answers: ["extra", "client"] },
      ] },
      { title: "Growing Income: Key Topic 3", body: "How should you respond professionally when a fixed-price client asks for three extra pages mid-project? Write a polite 3-sentence client message acknowledging an extra feature request and oﬀering a separate milestone quote: CodeLevel Freelancing Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: client)", answers: ["client", "extra", "growing income: key topic 3", "growing income"] },
        { q: "Which level does 'Growing Income: Key Topic 3' belong to?", answers: ["growing income", "growing"] },
        { q: "Type 'extra' to confirm the key concept from this topic.", answers: ["extra", "client"] },
      ] },
    ] },
  ],
  "graphic": [
    { title: "Design Basics", topics: [
      { title: "Design Basics: Key Topic 1", body: "CODELEVEL NOTES • VISUAL COMMUNICATION & GRAPHIC DESIGN Complete Graphic Design Notes & Practice Guide Visual hierarchy, typography pairing, color theory, grid alignment, raster vs. vector formats, and design exercises. Topic 1: Core Principles (CRAP & Visual Hierarchy) Strong graphic communication guides the viewer's eye deliberately through Contrast (size, weight, color diﬀerences), Repetition (consistent styles and motifs), Alignment (invisible grid axes), and Proximity (grouping related elements while using generous negative space).", qs: [
        { q: "What is this topic mainly about? (keyword: design)", answers: ["design", "graphic", "design basics: key topic 1", "design basics"] },
        { q: "Which level does 'Design Basics: Key Topic 1' belong to?", answers: ["design basics", "design"] },
        { q: "Type 'graphic' to confirm the key concept from this topic.", answers: ["graphic", "design"] },
      ] },
      { title: "Design Basics: Key Topic 2", body: "PRACTICE EXERCISE 1: LAYOUT & HIERARCHY CRITIQUE 1. How does Proximity help a reader scan a poster or UI card faster without adding borders around every item?", qs: [
        { q: "What is this topic mainly about? (keyword: adding)", answers: ["adding", "around", "design basics: key topic 2", "design basics"] },
        { q: "Which level does 'Design Basics: Key Topic 2' belong to?", answers: ["design basics", "design"] },
        { q: "Type 'around' to confirm the key concept from this topic.", answers: ["around", "adding"] },
      ] },
      { title: "Design Basics: Key Topic 3", body: "Rank the visual hierarchy order (1st to 4th) for an event poster containing: Venue Address, Event Title, Date/Time, and Sponsor Logos: Topic 2: Typography, Kerning, Tracking & Leading Typography shapes tone and legibility. Pair a distinctive display or serif headline typeface with a clean neutral sans-serif body font (limit layouts to 2 font families).", qs: [
        { q: "What is this topic mainly about? (keyword: event)", answers: ["event", "font", "design basics: key topic 3", "design basics"] },
        { q: "Which level does 'Design Basics: Key Topic 3' belong to?", answers: ["design basics", "design"] },
        { q: "Type 'font' to confirm the key concept from this topic.", answers: ["font", "event"] },
      ] },
    ] },
    { title: "Photoshop", topics: [
      { title: "Photoshop: Key Topic 1", body: "Kerning: Adjusting spacing between specific pairs of letters (e.g., AV or To). Tracking: Uniform letter-spacing across an entire word or uppercase label.", qs: [
        { q: "What is this topic mainly about? (keyword: across)", answers: ["across", "adjusting", "photoshop: key topic 1", "photoshop"] },
        { q: "Which level does 'Photoshop: Key Topic 1' belong to?", answers: ["photoshop"] },
        { q: "Type 'adjusting' to confirm the key concept from this topic.", answers: ["adjusting", "across"] },
      ] },
      { title: "Photoshop: Key Topic 2", body: "Leading (Line Height): Vertical baseline-to-baseline spacing—typically 1.4× to 1.6× font size for body paragraphs. PRACTICE EXERCISE 2: TYPOGRAPHIC CRAFT 1.", qs: [
        { q: "What is this topic mainly about? (keyword: baseline-to-baseline)", answers: ["baseline-to-baseline", "body", "photoshop: key topic 2", "photoshop"] },
        { q: "Which level does 'Photoshop: Key Topic 2' belong to?", answers: ["photoshop"] },
        { q: "Type 'body' to confirm the key concept from this topic.", answers: ["body", "baseline-to-baseline"] },
      ] },
      { title: "Photoshop: Key Topic 3", body: "State the diﬀerence between kerning and tracking. CodeLevel Graphic Design Notes & Practice Guide Page 1 of 2 2.", qs: [
        { q: "What is this topic mainly about? (keyword: design)", answers: ["design", "erence", "photoshop: key topic 3", "photoshop"] },
        { q: "Which level does 'Photoshop: Key Topic 3' belong to?", answers: ["photoshop"] },
        { q: "Type 'erence' to confirm the key concept from this topic.", answers: ["erence", "design"] },
      ] },
    ] },
    { title: "Illustrator", topics: [
      { title: "Illustrator: Key Topic 1", body: "Specify a balanced type scale (font size, weight, and leading) for a magazine article headline, subhead, and body text: Topic 3: Color Theory, Contrast & File Formats (Raster vs. Vector) Apply the 60-30-10 rule (60% dominant neutral background, 30% secondary structural surface, 10% high-contrast accent) and maintain WCAG AA contrast (at least 4.5:1 for body text).", qs: [
        { q: "What is this topic mainly about? (keyword: body)", answers: ["body", "contrast", "illustrator: key topic 1", "illustrator"] },
        { q: "Which level does 'Illustrator: Key Topic 1' belong to?", answers: ["illustrator"] },
        { q: "Type 'contrast' to confirm the key concept from this topic.", answers: ["contrast", "body"] },
      ] },
      { title: "Illustrator: Key Topic 2", body: "Format Category Color Mode, Resolution & Best Use Vector (SVG, AI, EPS, PDF) Mathematical paths scaling infinitely without pixelation—mandatory for logos, icons, and illustrations. Raster (PNG, JPG, WEBP, PSD) Pixel grids; use RGB at 72–144 PPI for screens and CMYK at 300 DPI with 3mm bleed for print.", qs: [
        { q: "What is this topic mainly about? (keyword: best)", answers: ["best", "bleed", "illustrator: key topic 2", "illustrator"] },
        { q: "Which level does 'Illustrator: Key Topic 2' belong to?", answers: ["illustrator"] },
        { q: "Type 'bleed' to confirm the key concept from this topic.", answers: ["bleed", "best"] },
      ] },
      { title: "Illustrator: Key Topic 3", body: "PRACTICE EXERCISE 3: COLOR & PRODUCTION SPECS 1. Why must a brand logo always be delivered in a vector format (SVG / PDF) rather than a 72 DPI JPEG?", qs: [
        { q: "What is this topic mainly about? (keyword: always)", answers: ["always", "brand", "illustrator: key topic 3", "illustrator"] },
        { q: "Which level does 'Illustrator: Key Topic 3' belong to?", answers: ["illustrator"] },
        { q: "Type 'brand' to confirm the key concept from this topic.", answers: ["brand", "always"] },
      ] },
    ] },
    { title: "Logo & Branding", topics: [
      { title: "Logo & Branding: Key Topic 1", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "logo & branding: key topic 1", "logo & branding"] },
        { q: "Which level does 'Logo & Branding: Key Topic 1' belong to?", answers: ["logo & branding", "logo"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
      { title: "Logo & Branding: Key Topic 2", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "logo & branding: key topic 2", "logo & branding"] },
        { q: "Which level does 'Logo & Branding: Key Topic 2' belong to?", answers: ["logo & branding", "logo"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
      { title: "Logo & Branding: Key Topic 3", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "logo & branding: key topic 3", "logo & branding"] },
        { q: "Which level does 'Logo & Branding: Key Topic 3' belong to?", answers: ["logo & branding", "logo"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
    ] },
    { title: "Client Projects", topics: [
      { title: "Client Projects: Key Topic 1", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "client projects: key topic 1", "client projects"] },
        { q: "Which level does 'Client Projects: Key Topic 1' belong to?", answers: ["client projects", "client"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
      { title: "Client Projects: Key Topic 2", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "client projects: key topic 2", "client projects"] },
        { q: "Which level does 'Client Projects: Key Topic 2' belong to?", answers: ["client projects", "client"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
      { title: "Client Projects: Key Topic 3", body: "Specify the exact color mode, resolution (DPI), and bleed setting required before sending a flyer to a commercial oﬀset printer: CodeLevel Graphic Design Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bleed)", answers: ["bleed", "color", "client projects: key topic 3", "client projects"] },
        { q: "Which level does 'Client Projects: Key Topic 3' belong to?", answers: ["client projects", "client"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "bleed"] },
      ] },
    ] },
  ],
  "typescript": [
    { title: "Types Basics", topics: [
      { title: "Types Basics: Key Topic 1", body: "CODELEVEL NOTES • STATIC TYPING FOR JAVASCRIPT Complete TypeScript Notes & Practice Guide Type annotations, interfaces vs. type aliases, union narrowing, generics, utility types, and practice exercises.", qs: [
        { q: "What is this topic mainly about? (keyword: practice)", answers: ["practice", "type", "types basics: key topic 1", "types basics"] },
        { q: "Which level does 'Types Basics: Key Topic 1' belong to?", answers: ["types basics", "types"] },
        { q: "Type 'type' to confirm the key concept from this topic.", answers: ["type", "practice"] },
      ] },
      { title: "Types Basics: Key Topic 2", body: "Topic 1: Type Annotations, Inference & Special Types TypeScript is a statically typed superset of JavaScript that compiles down to plain JavaScript while catching type mismatches at build time.", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "type", "types basics: key topic 2", "types basics"] },
        { q: "Which level does 'Types Basics: Key Topic 2' belong to?", answers: ["types basics", "types"] },
        { q: "Type 'type' to confirm the key concept from this topic.", answers: ["type", "javascript"] },
      ] },
      { title: "Types Basics: Key Topic 3", body: "TypeScript automatically infers types from initializers, so explicit annotations are primarily needed on function parameters, empty variables, and complex objects. let courseTitle: string = \"TypeScript Essentials\"; let maxStudents = 50; // inferred as number const tags: string[] = [\"types\", \"generics\"]; function formatPrice(amount: number, currency: string = \"USD\"): string { return `${currency} ${amount.toFixed(2)}`; } Special Type Safety & Behavior unknown Type-safe counterpart to any; requires type narrowing before accessing properties or calling methods. any Disables type checking completely; avoid in production code. void / never void means a function returns no value; never represents unreachable code (e.g., always throws).", qs: [
        { q: "What is this topic mainly about? (keyword: string)", answers: ["string", "function", "types basics: key topic 3", "types basics"] },
        { q: "Which level does 'Types Basics: Key Topic 3' belong to?", answers: ["types basics", "types"] },
        { q: "Type 'function' to confirm the key concept from this topic.", answers: ["function", "string"] },
      ] },
    ] },
    { title: "Interfaces", topics: [
      { title: "Interfaces: Key Topic 1", body: "PRACTICE EXERCISE 1: STATIC TYPES & SAFETY 1.", qs: [
        { q: "What is this topic mainly about? (keyword: exercise)", answers: ["exercise", "practice", "interfaces: key topic 1", "interfaces"] },
        { q: "Which level does 'Interfaces: Key Topic 1' belong to?", answers: ["interfaces"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "exercise"] },
      ] },
      { title: "Interfaces: Key Topic 2", body: "Why is unknown safer than any when handling parsed JSON from an external API?", qs: [
        { q: "What is this topic mainly about? (keyword: any)", answers: ["any", "api", "interfaces: key topic 2", "interfaces"] },
        { q: "Which level does 'Interfaces: Key Topic 2' belong to?", answers: ["interfaces"] },
        { q: "Type 'api' to confirm the key concept from this topic.", answers: ["api", "any"] },
      ] },
      { title: "Interfaces: Key Topic 3", body: "Write a typed function isEligible(age: number, hasTicket: boolean): boolean that returns true if age is at least 18 and hasTicket is true: CodeLevel TypeScript Notes & Practice Guide Page 1 of 3 Topic 2: Interfaces, Type Aliases & Structural Typing TypeScript uses structural typing (duck typing): two types are compatible if their shapes match.", qs: [
        { q: "What is this topic mainly about? (keyword: typing)", answers: ["typing", "age", "interfaces: key topic 3", "interfaces"] },
        { q: "Which level does 'Interfaces: Key Topic 3' belong to?", answers: ["interfaces"] },
        { q: "Type 'age' to confirm the key concept from this topic.", answers: ["age", "typing"] },
      ] },
    ] },
    { title: "Functions & Generics", topics: [
      { title: "Functions & Generics: Key Topic 1", body: "Both interface and type define object contracts, with interface supporting declaration merging and type supporting unions, tuples, and mapped types. interface User { readonly id: number; name: string; email?: string; // optional property } type Role = \"admin\" | \"editor\" | \"viewer\"; PRACTICE EXERCISE 2: OBJECT CONTRACTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: interface)", answers: ["interface", "type", "functions & generics: key topic 1", "functions & generics"] },
        { q: "Which level does 'Functions & Generics: Key Topic 1' belong to?", answers: ["functions & generics", "functions"] },
        { q: "Type 'type' to confirm the key concept from this topic.", answers: ["type", "interface"] },
      ] },
      { title: "Functions & Generics: Key Topic 2", body: "What happens if you try to reassign user.id = 99 when id is marked readonly?", qs: [
        { q: "What is this topic mainly about? (keyword: happens)", answers: ["happens", "marked", "functions & generics: key topic 2", "functions & generics"] },
        { q: "Which level does 'Functions & Generics: Key Topic 2' belong to?", answers: ["functions & generics", "functions"] },
        { q: "Type 'marked' to confirm the key concept from this topic.", answers: ["marked", "happens"] },
      ] },
      { title: "Functions & Generics: Key Topic 3", body: "Define an interface Product with id (number), title (string), and optional discount (number): Topic 3: Union Types, Discriminated Unions & Type Narrowing Union types (A | B) allow a value to be one of several types.", qs: [
        { q: "What is this topic mainly about? (keyword: types)", answers: ["types", "number", "functions & generics: key topic 3", "functions & generics"] },
        { q: "Which level does 'Functions & Generics: Key Topic 3' belong to?", answers: ["functions & generics", "functions"] },
        { q: "Type 'number' to confirm the key concept from this topic.", answers: ["number", "types"] },
      ] },
    ] },
    { title: "Classes", topics: [
      { title: "Classes: Key Topic 1", body: "TypeScript narrows unions through typeof, instanceof, the in operator, or a shared literal discriminant field. type ApiResult = | { status: \"success\"; data: string[] } | { status: \"error\"; message: string }; function renderResult(res: ApiResult): string { if (res.status === \"success\") { return `Loaded ${res.data.length} items`; } return `Error: ${res.message}`; } CodeLevel TypeScript Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: TYPE NARROWING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: string)", answers: ["string", "apiresult", "classes: key topic 1", "classes"] },
        { q: "Which level does 'Classes: Key Topic 1' belong to?", answers: ["classes"] },
        { q: "Type 'apiresult' to confirm the key concept from this topic.", answers: ["apiresult", "string"] },
      ] },
      { title: "Classes: Key Topic 2", body: "How does a shared literal property like status: \"success\" | \"error\" help TypeScript narrow a union inside an if block?", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "does", "classes: key topic 2", "classes"] },
        { q: "Which level does 'Classes: Key Topic 2' belong to?", answers: ["classes"] },
        { q: "Type 'does' to confirm the key concept from this topic.", answers: ["does", "block"] },
      ] },
      { title: "Classes: Key Topic 3", body: "Write a function printId(id: string | number) that converts strings to uppercase and doubles numbers: Topic 4: Generics & Built-In Utility Types Generics (<T>) create reusable, type-safe components and functions that preserve caller types instead of falling back to any.", qs: [
        { q: "What is this topic mainly about? (keyword: generics)", answers: ["generics", "types", "classes: key topic 3", "classes"] },
        { q: "Which level does 'Classes: Key Topic 3' belong to?", answers: ["classes"] },
        { q: "Type 'types' to confirm the key concept from this topic.", answers: ["types", "generics"] },
      ] },
    ] },
    { title: "TS Project", topics: [
      { title: "TS Project: Key Topic 1", body: "Built-in utility types transform existing types cleanly. function wrapInArray<T>(value: T): T[] { return [value]; } type UserDraft = Partial<User>; type PublicUser = Omit<User, \"email\">; type UserSummary = Pick<User, \"id\" | \"name\">; PRACTICE EXERCISE 4: GENERICS & UTILITIES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: type)", answers: ["type", "user", "ts project: key topic 1", "ts project"] },
        { q: "Which level does 'TS Project: Key Topic 1' belong to?", answers: ["ts project", "ts"] },
        { q: "Type 'user' to confirm the key concept from this topic.", answers: ["user", "type"] },
      ] },
      { title: "TS Project: Key Topic 2", body: "Explain what Partial<T> and Record<string, number> represent.", qs: [
        { q: "What is this topic mainly about? (keyword: explain)", answers: ["explain", "number", "ts project: key topic 2", "ts project"] },
        { q: "Which level does 'TS Project: Key Topic 2' belong to?", answers: ["ts project", "ts"] },
        { q: "Type 'number' to confirm the key concept from this topic.", answers: ["number", "explain"] },
      ] },
      { title: "TS Project: Key Topic 3", body: "Write a generic function firstElement<T>(items: T[]): T | undefined: CodeLevel TypeScript Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: firstelement)", answers: ["firstelement", "function", "ts project: key topic 3", "ts project"] },
        { q: "Which level does 'TS Project: Key Topic 3' belong to?", answers: ["ts project", "ts"] },
        { q: "Type 'function' to confirm the key concept from this topic.", answers: ["function", "firstelement"] },
      ] },
    ] },
  ],
  "tailwind": [
    { title: "Tailwind Setup", topics: [
      { title: "Tailwind Setup: Key Topic 1", body: "CODELEVEL NOTES • UTILITY-FIRST STYLING Complete Tailwind CSS Notes & Practice Guide Utility classes, spacing & color scales, Flexbox & Grid utilities, responsive prefixes, state variants, and practice exercises.", qs: [
        { q: "What is this topic mainly about? (keyword: practice)", answers: ["practice", "classes", "tailwind setup: key topic 1", "tailwind setup"] },
        { q: "Which level does 'Tailwind Setup: Key Topic 1' belong to?", answers: ["tailwind setup", "tailwind"] },
        { q: "Type 'classes' to confirm the key concept from this topic.", answers: ["classes", "practice"] },
      ] },
      { title: "Tailwind Setup: Key Topic 2", body: "Topic 1: Utility-First Philosophy & Spacing / Color Scales Tailwind CSS provides low-level single-purpose utility classes directly in HTML markup instead of writing custom CSS rules.", qs: [
        { q: "What is this topic mainly about? (keyword: css)", answers: ["css", "classes", "tailwind setup: key topic 2", "tailwind setup"] },
        { q: "Which level does 'Tailwind Setup: Key Topic 2' belong to?", answers: ["tailwind setup", "tailwind"] },
        { q: "Type 'classes' to confirm the key concept from this topic.", answers: ["classes", "css"] },
      ] },
      { title: "Tailwind Setup: Key Topic 3", body: "Every spacing utility follows a consistent 0.25rem (4px) multiplier scale—so p-4 equals 1rem (16px) and mt-6 equals 1.5rem (24px). <div class=\"max-w-md mx-auto p-6 bg-white border border-slate-200 rounded-lg\"> <h2 class=\"text-xl font-bold text-slate-900 mb-2\">Utility Card</h2> <p class=\"text-sm text-slate-600 leading-relaxed\">Styled without custom CSS. </p> </div> Utility Prefix CSS Property & Examples p-* / px-* / py-* Padding all sides, horizontal (left/right), or vertical (top/bottom). m-* / mx-auto / -mt-2 Margin spacing, horizontal centering, and negative margins. bg-sky-600 / text-slate- 800 Color palette shades ranging from 50 (lightest) to 950 (darkest).", qs: [
        { q: "What is this topic mainly about? (keyword: class)", answers: ["class", "rem", "tailwind setup: key topic 3", "tailwind setup"] },
        { q: "Which level does 'Tailwind Setup: Key Topic 3' belong to?", answers: ["tailwind setup", "tailwind"] },
        { q: "Type 'rem' to confirm the key concept from this topic.", answers: ["rem", "class"] },
      ] },
    ] },
    { title: "Spacing & Colors", topics: [
      { title: "Spacing & Colors: Key Topic 1", body: "PRACTICE EXERCISE 1: SPACING & TYPOGRAPHY UTILITIES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: exercise)", answers: ["exercise", "practice", "spacing & colors: key topic 1", "spacing & colors"] },
        { q: "Which level does 'Spacing & Colors: Key Topic 1' belong to?", answers: ["spacing & colors", "spacing"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "exercise"] },
      ] },
      { title: "Spacing & Colors: Key Topic 2", body: "How many pixels do px-5 and gap-3 represent in Tailwind's default spacing scale?", qs: [
        { q: "What is this topic mainly about? (keyword: default)", answers: ["default", "gap-3", "spacing & colors: key topic 2", "spacing & colors"] },
        { q: "Which level does 'Spacing & Colors: Key Topic 2' belong to?", answers: ["spacing & colors", "spacing"] },
        { q: "Type 'gap-3' to confirm the key concept from this topic.", answers: ["gap-3", "default"] },
      ] },
      { title: "Spacing & Colors: Key Topic 3", body: "Write a Tailwind-styled <button> with cyan-600 background, white bold text, horizontal padding 4, vertical padding 2, and rounded corners: CodeLevel Tailwind CSS Notes & Practice Guide Page 1 of 3 Topic 2: Flexbox & Grid Layout Utilities Tailwind maps Flexbox and CSS Grid properties directly to intuitive utility classes, pairing cleanly with gap-* for consistent spacing between child items. <nav class=\"flex items-center justify-between px-6 py-4 bg-slate-900 text-white\"> <span class=\"font-bold tracking-wide\">CodeLevel</span> <div class=\"flex items-center gap-6 text-sm\"> <a href=\"#docs\">Docs</a> <a href=\"#labs\">Labs</a> </div> </nav> PRACTICE EXERCISE 2: FLEX & GRID ALIGNMENT 1.", qs: [
        { q: "What is this topic mainly about? (keyword: class)", answers: ["class", "flex", "spacing & colors: key topic 3", "spacing & colors"] },
        { q: "Which level does 'Spacing & Colors: Key Topic 3' belong to?", answers: ["spacing & colors", "spacing"] },
        { q: "Type 'flex' to confirm the key concept from this topic.", answers: ["flex", "class"] },
      ] },
    ] },
    { title: "Flex & Grid", topics: [
      { title: "Flex & Grid: Key Topic 1", body: "Which combination of classes centers a child element both horizontally and vertically inside a container?", qs: [
        { q: "What is this topic mainly about? (keyword: both)", answers: ["both", "centers", "flex & grid: key topic 1", "flex & grid"] },
        { q: "Which level does 'Flex & Grid: Key Topic 1' belong to?", answers: ["flex & grid", "flex"] },
        { q: "Type 'centers' to confirm the key concept from this topic.", answers: ["centers", "both"] },
      ] },
      { title: "Flex & Grid: Key Topic 2", body: "Write a <div> using CSS Grid utilities to display 3 equal columns with a 24px (gap-6) gap: Topic 3: Mobile-First Responsive Breakpoints Tailwind uses a mobile-first breakpoint system.", qs: [
        { q: "What is this topic mainly about? (keyword: mobile-first)", answers: ["mobile-first", "breakpoint", "flex & grid: key topic 2", "flex & grid"] },
        { q: "Which level does 'Flex & Grid: Key Topic 2' belong to?", answers: ["flex & grid", "flex"] },
        { q: "Type 'breakpoint' to confirm the key concept from this topic.", answers: ["breakpoint", "mobile-first"] },
      ] },
      { title: "Flex & Grid: Key Topic 3", body: "Unprefixed utilities apply to all screen sizes, while prefixed utilities (sm: 640px, md: 768px, lg: 1024px, xl: 1280px) take eﬀect at that minimum width and above. <section class=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4\"> <div class=\"p-4 border rounded\">Column 1</div> <div class=\"p-4 border rounded\">Column 2</div> </section> CodeLevel Tailwind CSS Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: RESPONSIVE DESIGN 1.", qs: [
        { q: "What is this topic mainly about? (keyword: div)", answers: ["div", "class", "flex & grid: key topic 3", "flex & grid"] },
        { q: "Which level does 'Flex & Grid: Key Topic 3' belong to?", answers: ["flex & grid", "flex"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "div"] },
      ] },
    ] },
    { title: "Responsive Design", topics: [
      { title: "Responsive Design: Key Topic 1", body: "In text-base md:text-lg lg:text-xl, what font size utility is active on a 800px tablet screen?", qs: [
        { q: "What is this topic mainly about? (keyword: active)", answers: ["active", "font", "responsive design: key topic 1", "responsive design"] },
        { q: "Which level does 'Responsive Design: Key Topic 1' belong to?", answers: ["responsive design", "responsive"] },
        { q: "Type 'font' to confirm the key concept from this topic.", answers: ["font", "active"] },
      ] },
      { title: "Responsive Design: Key Topic 2", body: "Write a flex container that stacks vertically on mobile (flex-col) and switches to a horizontal row on md screens and up: Topic 4: State Variants, Dark Mode & Arbitrary Values Interactive states and themes are prefixed directly onto utilities: hover:, focus:, active:, disabled:, group-hover:, and dark:.", qs: [
        { q: "What is this topic mainly about? (keyword: dark)", answers: ["dark", "active", "responsive design: key topic 2", "responsive design"] },
        { q: "Which level does 'Responsive Design: Key Topic 2' belong to?", answers: ["responsive design", "responsive"] },
        { q: "Type 'active' to confirm the key concept from this topic.", answers: ["active", "dark"] },
      ] },
      { title: "Responsive Design: Key Topic 3", body: "When one-oﬀ custom values are needed, wrap them in square brackets like w-[340px] or bg-[#0f172a]. <input type=\"email\" class=\"w-full px-3 py-2 border border-slate-300 rounded-md focus:outline- none focus:ring-2 focus:ring-cyan-500\" placeholder=\"you@example.com\"> PRACTICE EXERCISE 4: STATES & CUSTOM VALUES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: focus)", answers: ["focus", "custom", "responsive design: key topic 3", "responsive design"] },
        { q: "Which level does 'Responsive Design: Key Topic 3' belong to?", answers: ["responsive design", "responsive"] },
        { q: "Type 'custom' to confirm the key concept from this topic.", answers: ["custom", "focus"] },
      ] },
    ] },
    { title: "Landing Page", topics: [
      { title: "Landing Page: Key Topic 1", body: "How does the group and group-hover:* pattern allow styling a child element when its parent card is hovered?", qs: [
        { q: "What is this topic mainly about? (keyword: allow)", answers: ["allow", "card", "landing page: key topic 1", "landing page"] },
        { q: "Which level does 'Landing Page: Key Topic 1' belong to?", answers: ["landing page", "landing"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "allow"] },
      ] },
      { title: "Landing Page: Key Topic 2", body: "Write Tailwind classes for a link that is text-cyan-700, turns text-cyan-900 and underlined on hover, and has arbitrary width 220px: CodeLevel Tailwind CSS Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: tailwind)", answers: ["tailwind", "arbitrary", "landing page: key topic 2", "landing page"] },
        { q: "Which level does 'Landing Page: Key Topic 2' belong to?", answers: ["landing page", "landing"] },
        { q: "Type 'arbitrary' to confirm the key concept from this topic.", answers: ["arbitrary", "tailwind"] },
      ] },
      { title: "Landing Page: Key Topic 3", body: "Write Tailwind classes for a link that is text-cyan-700, turns text-cyan-900 and underlined on hover, and has arbitrary width 220px: CodeLevel Tailwind CSS Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: tailwind)", answers: ["tailwind", "arbitrary", "landing page: key topic 3", "landing page"] },
        { q: "Which level does 'Landing Page: Key Topic 3' belong to?", answers: ["landing page", "landing"] },
        { q: "Type 'arbitrary' to confirm the key concept from this topic.", answers: ["arbitrary", "tailwind"] },
      ] },
    ] },
  ],
  "aeo": [
    { title: "AEO Basics", topics: [
      { title: "AEO Basics: Key Topic 1", body: "CODELEVEL NOTES • ANSWER ENGINE OPTIMIZATION (AEO) Complete AEO Notes & Practice Guide Direct-answer structuring, featured snippets, voice search optimization, FAQPage schema, and exercises after every module.", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "optimization", "aeo basics: key topic 1", "aeo basics"] },
        { q: "Which level does 'AEO Basics: Key Topic 1' belong to?", answers: ["aeo basics", "aeo"] },
        { q: "Type 'optimization' to confirm the key concept from this topic.", answers: ["optimization", "aeo"] },
      ] },
      { title: "AEO Basics: Key Topic 2", body: "Topic 1: What Is Answer Engine Optimization (AEO)?", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "answer", "aeo basics: key topic 2", "aeo basics"] },
        { q: "Which level does 'AEO Basics: Key Topic 2' belong to?", answers: ["aeo basics", "aeo"] },
        { q: "Type 'answer' to confirm the key concept from this topic.", answers: ["answer", "aeo"] },
      ] },
      { title: "AEO Basics: Key Topic 3", body: "Answer Engine Optimization (AEO) structures web content so search engines, voice assistants, and AI answer interfaces can extract concise, authoritative answers directly rather than requiring users to click through multiple blue links.", qs: [
        { q: "What is this topic mainly about? (keyword: answer)", answers: ["answer", "aeo", "aeo basics: key topic 3", "aeo basics"] },
        { q: "Which level does 'AEO Basics: Key Topic 3' belong to?", answers: ["aeo basics", "aeo"] },
        { q: "Type 'aeo' to confirm the key concept from this topic.", answers: ["aeo", "answer"] },
      ] },
    ] },
    { title: "Question Research", topics: [
      { title: "Question Research: Key Topic 1", body: "AEO Primary Goal SEO ranks pages in search listings; AEO wins Position Zero (Featured Snippets, People Also Ask, and voice responses).", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "ask", "question research: key topic 1", "question research"] },
        { q: "Which level does 'Question Research: Key Topic 1' belong to?", answers: ["question research", "question"] },
        { q: "Type 'ask' to confirm the key concept from this topic.", answers: ["ask", "aeo"] },
      ] },
      { title: "Question Research: Key Topic 2", body: "Query Pattern SEO targets broad keyword phrases; AEO targets conversational questions (What, How, Why, Compare).", qs: [
        { q: "What is this topic mainly about? (keyword: targets)", answers: ["targets", "aeo", "question research: key topic 2", "question research"] },
        { q: "Which level does 'Question Research: Key Topic 2' belong to?", answers: ["question research", "question"] },
        { q: "Type 'aeo' to confirm the key concept from this topic.", answers: ["aeo", "targets"] },
      ] },
      { title: "Question Research: Key Topic 3", body: "Content Format AEO relies on immediate 40–60 word direct definitions, numbered steps, and clean comparison tables.", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "clean", "question research: key topic 3", "question research"] },
        { q: "Which level does 'Question Research: Key Topic 3' belong to?", answers: ["question research", "question"] },
        { q: "Type 'clean' to confirm the key concept from this topic.", answers: ["clean", "aeo"] },
      ] },
    ] },
    { title: "Featured Answers", topics: [
      { title: "Featured Answers: Key Topic 1", body: "PRACTICE EXERCISE 1: AEO FUNDAMENTALS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "exercise", "featured answers: key topic 1", "featured answers"] },
        { q: "Which level does 'Featured Answers: Key Topic 1' belong to?", answers: ["featured answers", "featured"] },
        { q: "Type 'exercise' to confirm the key concept from this topic.", answers: ["exercise", "aeo"] },
      ] },
      { title: "Featured Answers: Key Topic 2", body: "Why does AEO emphasize placing a concise 40–55 word answer immediately beneath a question-based <h2>?", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "answer", "featured answers: key topic 2", "featured answers"] },
        { q: "Which level does 'Featured Answers: Key Topic 2' belong to?", answers: ["featured answers", "featured"] },
        { q: "Type 'answer' to confirm the key concept from this topic.", answers: ["answer", "aeo"] },
      ] },
      { title: "Featured Answers: Key Topic 3", body: "Rewrite the broad keyword \"sql indexing\" into three conversational AEO target questions: Topic 2: Structuring Content for Featured Snippets & PAA Answer engines extract four main snippet formats: Paragraph Snippets (definitions), Numbered Lists (processes/tutorials), Bulleted Lists (feature roundups), and Tables (specs and pricing comparisons).", qs: [
        { q: "What is this topic mainly about? (keyword: lists)", answers: ["lists", "snippets", "featured answers: key topic 3", "featured answers"] },
        { q: "Which level does 'Featured Answers: Key Topic 3' belong to?", answers: ["featured answers", "featured"] },
        { q: "Type 'snippets' to confirm the key concept from this topic.", answers: ["snippets", "lists"] },
      ] },
    ] },
    { title: "Schema & FAQ", topics: [
      { title: "Schema & FAQ: Key Topic 1", body: "CodeLevel AEO Notes & Practice Guide Page 1 of 3 <section> <h2>How Does HTTPS Encrypt Web Traffic?</h2> <p>HTTPS secures browser-to-server communication using TLS encryption, verifying server identity with digital certificates and preventing third parties from reading or tampering with transmitted data.</p> </section> PRACTICE EXERCISE 2: SNIPPET ENGINEERING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: https)", answers: ["https", "practice", "schema & faq: key topic 1", "schema & faq"] },
        { q: "Which level does 'Schema & FAQ: Key Topic 1' belong to?", answers: ["schema & faq", "schema"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "https"] },
      ] },
      { title: "Schema & FAQ: Key Topic 2", body: "Which snippet format works best for a query asking \"Steps to deploy a static site on GitHub Pages\"?", qs: [
        { q: "What is this topic mainly about? (keyword: asking)", answers: ["asking", "best", "schema & faq: key topic 2", "schema & faq"] },
        { q: "Which level does 'Schema & FAQ: Key Topic 2' belong to?", answers: ["schema & faq", "schema"] },
        { q: "Type 'best' to confirm the key concept from this topic.", answers: ["best", "asking"] },
      ] },
      { title: "Schema & FAQ: Key Topic 3", body: "Write a question heading and an exact 45-word direct-answer paragraph explaining What is CSS Flexbox?: Topic 3: Structured Data (JSON-LD) for Answer Engines JSON-LD Schema Markup explicitly communicates entities, questions, and answers to search engines in machine-readable format inside a <script type=\"application/ld+json\"> block. { \"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{ \"@type\": \"Question\", \"name\": \"What is AEO?\", \"acceptedAnswer\": { \"@type\": \"Answer\", \"text\": \"AEO is the practice of formatting content to deliver direct, verified answers to search and voice engines.\" } }] } CodeLevel AEO Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: ENTITY & FAQ MARKUP 1.", qs: [
        { q: "What is this topic mainly about? (keyword: type)", answers: ["type", "aeo", "schema & faq: key topic 3", "schema & faq"] },
        { q: "Which level does 'Schema & FAQ: Key Topic 3' belong to?", answers: ["schema & faq", "schema"] },
        { q: "Type 'aeo' to confirm the key concept from this topic.", answers: ["aeo", "type"] },
      ] },
    ] },
    { title: "AEO Project", topics: [
      { title: "AEO Project: Key Topic 1", body: "Why must every question and answer inside FAQPage JSON-LD also appear visibly on the webpage?", qs: [
        { q: "What is this topic mainly about? (keyword: answer)", answers: ["answer", "appear", "aeo project: key topic 1", "aeo project"] },
        { q: "Which level does 'AEO Project: Key Topic 1' belong to?", answers: ["aeo project", "aeo"] },
        { q: "Type 'appear' to confirm the key concept from this topic.", answers: ["appear", "answer"] },
      ] },
      { title: "AEO Project: Key Topic 2", body: "Name two other Schema.org types (besides FAQPage) that strengthen AEO visibility for instructional content: CodeLevel AEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "besides", "aeo project: key topic 2", "aeo project"] },
        { q: "Which level does 'AEO Project: Key Topic 2' belong to?", answers: ["aeo project", "aeo"] },
        { q: "Type 'besides' to confirm the key concept from this topic.", answers: ["besides", "aeo"] },
      ] },
      { title: "AEO Project: Key Topic 3", body: "Name two other Schema.org types (besides FAQPage) that strengthen AEO visibility for instructional content: CodeLevel AEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: aeo)", answers: ["aeo", "besides", "aeo project: key topic 3", "aeo project"] },
        { q: "Which level does 'AEO Project: Key Topic 3' belong to?", answers: ["aeo project", "aeo"] },
        { q: "Type 'besides' to confirm the key concept from this topic.", answers: ["besides", "aeo"] },
      ] },
    ] },
  ],
  "marketing": [
    { title: "Marketing Basics", topics: [
      { title: "Marketing Basics: Key Topic 1", body: "CODELEVEL NOTES • DIGITAL & GROWTH MARKETING Complete Marketing Notes & Practice Guide Value propositions, acquisition funnels, core campaign metrics, conversion optimization, and exercises after every topic. Topic 1: Positioning, ICP & Value Proposition Eﬀective marketing starts with clarity on who the product serves and why they should choose it over alternatives.", qs: [
        { q: "What is this topic mainly about? (keyword: marketing)", answers: ["marketing", "value", "marketing basics: key topic 1", "marketing basics"] },
        { q: "Which level does 'Marketing Basics: Key Topic 1' belong to?", answers: ["marketing basics", "marketing"] },
        { q: "Type 'value' to confirm the key concept from this topic.", answers: ["value", "marketing"] },
      ] },
      { title: "Marketing Basics: Key Topic 2", body: "An Ideal Customer Profile (ICP) defines the target buyer or organization, while a Value Proposition states the concrete outcome and diﬀerentiation delivered. Gain Framing: Highlighting urgent friction removed often drives faster action than listing generic product features.", qs: [
        { q: "What is this topic mainly about? (keyword: action)", answers: ["action", "buyer", "marketing basics: key topic 2", "marketing basics"] },
        { q: "Which level does 'Marketing Basics: Key Topic 2' belong to?", answers: ["marketing basics", "marketing"] },
        { q: "Type 'buyer' to confirm the key concept from this topic.", answers: ["buyer", "action"] },
      ] },
      { title: "Marketing Basics: Key Topic 3", body: "Message-Market Fit: Align landing page headlines, ads, and onboarding copy with the exact words customers use to describe their problem. PRACTICE EXERCISE 1: POSITIONING & MESSAGING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: ads)", answers: ["ads", "align", "marketing basics: key topic 3", "marketing basics"] },
        { q: "Which level does 'Marketing Basics: Key Topic 3' belong to?", answers: ["marketing basics", "marketing"] },
        { q: "Type 'align' to confirm the key concept from this topic.", answers: ["align", "ads"] },
      ] },
    ] },
    { title: "Social Media", topics: [
      { title: "Social Media: Key Topic 1", body: "Why is leading with customer outcomes stronger than listing technical features on a landing page? Draft a one-sentence value proposition for a note-taking app built for busy engineering students: Topic 2: The Marketing Funnel & User Lifecycle Customer journeys move across stages from initial discovery to long-term advocacy: Awareness → Consideration / Interest → Conversion / Acquisition → Retention → Referral.", qs: [
        { q: "What is this topic mainly about? (keyword: customer)", answers: ["customer", "acquisition", "social media: key topic 1", "social media"] },
        { q: "Which level does 'Social Media: Key Topic 1' belong to?", answers: ["social media", "social"] },
        { q: "Type 'acquisition' to confirm the key concept from this topic.", answers: ["acquisition", "customer"] },
      ] },
      { title: "Social Media: Key Topic 2", body: "Funnel Stage Primary Goal & Content Format Top of Funnel (ToFu) Reach broad relevant audiences via educational guides, short videos, and search discovery. Middle of Funnel (MoFu) Build trust through comparisons, case studies, webinars, and email sequences.", qs: [
        { q: "What is this topic mainly about? (keyword: funnel)", answers: ["funnel", "audiences", "social media: key topic 2", "social media"] },
        { q: "Which level does 'Social Media: Key Topic 2' belong to?", answers: ["social media", "social"] },
        { q: "Type 'audiences' to confirm the key concept from this topic.", answers: ["audiences", "funnel"] },
      ] },
      { title: "Social Media: Key Topic 3", body: "CodeLevel Marketing Notes & Practice Guide Page 1 of 3 Funnel Stage Primary Goal & Content Format Bottom of Funnel (BoFu) Remove risk and drive action with free trials, demos, clear pricing, and social proof. PRACTICE EXERCISE 2: FUNNEL ALIGNMENT 1.", qs: [
        { q: "What is this topic mainly about? (keyword: funnel)", answers: ["funnel", "practice", "social media: key topic 3", "social media"] },
        { q: "Which level does 'Social Media: Key Topic 3' belong to?", answers: ["social media", "social"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "funnel"] },
      ] },
    ] },
    { title: "Facebook Ads", topics: [
      { title: "Facebook Ads: Key Topic 1", body: "Match a detailed product comparison page to its funnel stage and explain what call-to- action fits best. Outline a 3-step retention loop to keep new users active during their first 14 days: Topic 3: Core Growth Metrics & Unit Economics Data-driven marketers track campaign eﬃciency and customer value rather than vanity impressions alone.", qs: [
        { q: "What is this topic mainly about? (keyword: action)", answers: ["action", "active", "facebook ads: key topic 1", "facebook ads"] },
        { q: "Which level does 'Facebook Ads: Key Topic 1' belong to?", answers: ["facebook ads", "facebook"] },
        { q: "Type 'active' to confirm the key concept from this topic.", answers: ["active", "action"] },
      ] },
      { title: "Facebook Ads: Key Topic 2", body: "Metric Formula / Meaning CTR (Click-Through Rate) (Clicks ÷ Impressions) × 100% — measures ad or headline relevance. CVR (Conversion Rate) (Conversions ÷ Clicks) × 100% — measures landing page and oﬀer eﬀectiveness.", qs: [
        { q: "What is this topic mainly about? (keyword: clicks)", answers: ["clicks", "measures", "facebook ads: key topic 2", "facebook ads"] },
        { q: "Which level does 'Facebook Ads: Key Topic 2' belong to?", answers: ["facebook ads", "facebook"] },
        { q: "Type 'measures' to confirm the key concept from this topic.", answers: ["measures", "clicks"] },
      ] },
      { title: "Facebook Ads: Key Topic 3", body: "CAC (Customer Acquisition Cost) Total sales & marketing spend divided by new customers acquired in that period. LTV (Lifetime Value) Expected net revenue generated by a customer over their full relationship with the business.", qs: [
        { q: "What is this topic mainly about? (keyword: customer)", answers: ["customer", "acquired", "facebook ads: key topic 3", "facebook ads"] },
        { q: "Which level does 'Facebook Ads: Key Topic 3' belong to?", answers: ["facebook ads", "facebook"] },
        { q: "Type 'acquired' to confirm the key concept from this topic.", answers: ["acquired", "customer"] },
      ] },
    ] },
    { title: "SEO Basics", topics: [
      { title: "SEO Basics: Key Topic 1", body: "PRACTICE EXERCISE 3: CAMPAIGN MATH & DIAGNOSTICS 1. A campaign gets 20,000 impressions, 600 clicks, and 30 signups.", qs: [
        { q: "What is this topic mainly about? (keyword: campaign)", answers: ["campaign", "clicks", "seo basics: key topic 1", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 1' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'clicks' to confirm the key concept from this topic.", answers: ["clicks", "campaign"] },
      ] },
      { title: "SEO Basics: Key Topic 2", body: "CodeLevel Marketing Notes & Practice Guide Page 2 of 3 2. If an ad has a high CTR (5%) but a very low landing page CVR (0.4%), where is the bottleneck?", qs: [
        { q: "What is this topic mainly about? (keyword: bottleneck)", answers: ["bottleneck", "ctr", "seo basics: key topic 2", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 2' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'ctr' to confirm the key concept from this topic.", answers: ["ctr", "bottleneck"] },
      ] },
      { title: "SEO Basics: Key Topic 3", body: "Topic 4: Conversion Rate Optimization (CRO) & Testing CRO systematically increases the percentage of visitors who complete a desired action without necessarily increasing traﬃc volume. Controlled A/B experiments compare a baseline (Control) against a single-variable change (Variant) using clear hypotheses and statistical significance.", qs: [
        { q: "What is this topic mainly about? (keyword: cro)", answers: ["cro", "action", "seo basics: key topic 3", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 3' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'action' to confirm the key concept from this topic.", answers: ["action", "cro"] },
      ] },
    ] },
    { title: "Campaign Project", topics: [
      { title: "Campaign Project: Key Topic 1", body: "PRACTICE EXERCISE 4: CRO HYPOTHESIS WRITING 1. Why should an A/B test avoid changing five visual elements at once?", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "changing", "campaign project: key topic 1", "campaign project"] },
        { q: "Which level does 'Campaign Project: Key Topic 1' belong to?", answers: ["campaign project", "campaign"] },
        { q: "Type 'changing' to confirm the key concept from this topic.", answers: ["changing", "avoid"] },
      ] },
      { title: "Campaign Project: Key Topic 2", body: "Write a structured CRO hypothesis for a checkout form with high cart abandonment: CodeLevel Marketing Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: abandonment)", answers: ["abandonment", "cart", "campaign project: key topic 2", "campaign project"] },
        { q: "Which level does 'Campaign Project: Key Topic 2' belong to?", answers: ["campaign project", "campaign"] },
        { q: "Type 'cart' to confirm the key concept from this topic.", answers: ["cart", "abandonment"] },
      ] },
      { title: "Campaign Project: Key Topic 3", body: "Write a structured CRO hypothesis for a checkout form with high cart abandonment: CodeLevel Marketing Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: abandonment)", answers: ["abandonment", "cart", "campaign project: key topic 3", "campaign project"] },
        { q: "Which level does 'Campaign Project: Key Topic 3' belong to?", answers: ["campaign project", "campaign"] },
        { q: "Type 'cart' to confirm the key concept from this topic.", answers: ["cart", "abandonment"] },
      ] },
    ] },
  ],
  "seo": [
    { title: "SEO Basics", topics: [
      { title: "SEO Basics: Key Topic 1", body: "CODELEVEL NOTES • SEARCH ENGINE OPTIMIZATION Complete SEO Notes & Practice Guide Crawling & indexing, search intent, on-page HTML optimization, technical SEO, Core Web Vitals, and exercises after every module. Topic 1: How Search Engines Work (Crawl, Index, Rank) Organic search visibility depends on three sequential stages: Crawling (automated bots discover URLs via links and XML sitemaps), Indexing (rendering page content and storing structured signals in the search index), and Ranking (ordering relevant results based on query intent, page quality, and authority). robots.txt: Controls crawler access to paths, but does not guarantee removal from search results if external pages link to a URL. noindex Meta Tag: Explicitly instructs search engines not to include a page in the index.", qs: [
        { q: "What is this topic mainly about? (keyword: search)", answers: ["search", "index", "seo basics: key topic 1", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 1' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'index' to confirm the key concept from this topic.", answers: ["index", "search"] },
      ] },
      { title: "SEO Basics: Key Topic 2", body: "PRACTICE EXERCISE 1: CRAWLING & INDEXING 1. Why can blocking a page in robots.txt prevent search engines from seeing a noindex tag on that page?", qs: [
        { q: "What is this topic mainly about? (keyword: blocking)", answers: ["blocking", "crawling", "seo basics: key topic 2", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 2' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'crawling' to confirm the key concept from this topic.", answers: ["crawling", "blocking"] },
      ] },
      { title: "SEO Basics: Key Topic 3", body: "Write a valid robots.txt snippet that blocks /admin/ for all user agents and specifies a sitemap URL: Topic 2: Keyword Research & Search Intent Modern keyword strategy prioritizes search intent (the underlying goal of the searcher) over raw search volume alone. Intent Category Query Example & Ideal Page Type Informational \"how does CSS Grid work\" → In-depth tutorial, guide, or reference documentation.", qs: [
        { q: "What is this topic mainly about? (keyword: intent)", answers: ["intent", "search", "seo basics: key topic 3", "seo basics"] },
        { q: "Which level does 'SEO Basics: Key Topic 3' belong to?", answers: ["seo basics", "seo"] },
        { q: "Type 'search' to confirm the key concept from this topic.", answers: ["search", "intent"] },
      ] },
    ] },
    { title: "Keyword Research", topics: [
      { title: "Keyword Research: Key Topic 1", body: "Commercial Investigation \"best static site generators 2026\" → Comparison matrix, benchmarks, and reviews. CodeLevel SEO Notes & Practice Guide Page 1 of 3 Intent Category Query Example & Ideal Page Type Transactional \"buy domain name online\" → Streamlined product or pricing signup page.", qs: [
        { q: "What is this topic mainly about? (keyword: benchmarks)", answers: ["benchmarks", "best", "keyword research: key topic 1", "keyword research"] },
        { q: "Which level does 'Keyword Research: Key Topic 1' belong to?", answers: ["keyword research", "keyword"] },
        { q: "Type 'best' to confirm the key concept from this topic.", answers: ["best", "benchmarks"] },
      ] },
      { title: "Keyword Research: Key Topic 2", body: "Navigational \"CodeLevel login\" → Direct brand homepage or portal login screen. PRACTICE EXERCISE 2: SEARCH INTENT MAPPING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: login)", answers: ["login", "brand", "keyword research: key topic 2", "keyword research"] },
        { q: "Which level does 'Keyword Research: Key Topic 2' belong to?", answers: ["keyword research", "keyword"] },
        { q: "Type 'brand' to confirm the key concept from this topic.", answers: ["brand", "login"] },
      ] },
      { title: "Keyword Research: Key Topic 3", body: "Classify the query \"python vs javascript for backend\" by search intent and explain what content sections it needs. List three long-tail informational keywords for a beginner SQL tutorial website: Topic 3: On-Page SEO & Semantic HTML Signals On-page optimization helps both users and search crawlers understand a page's topic hierarchy immediately. <head> <title>SQL Joins Explained with Examples | CodeLevel</title> <meta name=\"description\" content=\"Learn INNER, LEFT, RIGHT, and FULL OUTER SQL joins with visual tables and practice queries.\"> <link rel=\"canonical\" href=\"https://example.com/sql-joins\"> </head> Title Tag: Keep primary keyword near the start (~50–60 characters) so it avoids truncation in SERPs.", qs: [
        { q: "What is this topic mainly about? (keyword: sql)", answers: ["sql", "title", "keyword research: key topic 3", "keyword research"] },
        { q: "Which level does 'Keyword Research: Key Topic 3' belong to?", answers: ["keyword research", "keyword"] },
        { q: "Type 'title' to confirm the key concept from this topic.", answers: ["title", "sql"] },
      ] },
    ] },
    { title: "On-Page SEO", topics: [
      { title: "On-Page SEO: Key Topic 1", body: "Heading Hierarchy & Internal Links: Use descriptive anchor text (avoid \"click here\") to connect related topic clusters. PRACTICE EXERCISE 3: ON-PAGE MARKUP 1.", qs: [
        { q: "What is this topic mainly about? (keyword: anchor)", answers: ["anchor", "avoid", "on-page seo: key topic 1", "on-page seo"] },
        { q: "Which level does 'On-Page SEO: Key Topic 1' belong to?", answers: ["on-page seo", "on-page"] },
        { q: "Type 'avoid' to confirm the key concept from this topic.", answers: ["avoid", "anchor"] },
      ] },
      { title: "On-Page SEO: Key Topic 2", body: "What problem does a <link rel=\"canonical\"> tag solve when URLs have tracking parameters like ?utm_source=email? CodeLevel SEO Notes & Practice Guide Page 2 of 3 2.", qs: [
        { q: "What is this topic mainly about? (keyword: canonical)", answers: ["canonical", "does", "on-page seo: key topic 2", "on-page seo"] },
        { q: "Which level does 'On-Page SEO: Key Topic 2' belong to?", answers: ["on-page seo", "on-page"] },
        { q: "Type 'does' to confirm the key concept from this topic.", answers: ["does", "canonical"] },
      ] },
      { title: "On-Page SEO: Key Topic 3", body: "Write an optimized <title> tag and <meta name=\"description\"> for a complete TypeScript cheat sheet page: Topic 4: Technical SEO, Core Web Vitals & Structured Data Technical SEO ensures fast rendering, mobile usability, clean HTTPS delivery, and rich search snippets via JSON-LD Schema. Core Web Vital What It Measures & Target Threshold LCP (Largest Contentful Paint) Loading speed of main hero image or text block (Target: ≤ 2.5s).", qs: [
        { q: "What is this topic mainly about? (keyword: core)", answers: ["core", "seo", "on-page seo: key topic 3", "on-page seo"] },
        { q: "Which level does 'On-Page SEO: Key Topic 3' belong to?", answers: ["on-page seo", "on-page"] },
        { q: "Type 'seo' to confirm the key concept from this topic.", answers: ["seo", "core"] },
      ] },
    ] },
    { title: "Off-Page & Links", topics: [
      { title: "Off-Page & Links: Key Topic 1", body: "INP (Interaction to Next Paint) Responsiveness across all user clicks/taps/keypresses (Target: ≤ 200ms). CLS (Cumulative Layout Shift) Visual stability without unexpected layout jumps (Target: ≤ 0.1).", qs: [
        { q: "What is this topic mainly about? (keyword: layout)", answers: ["layout", "target", "off-page & links: key topic 1", "off-page & links"] },
        { q: "Which level does 'Off-Page & Links: Key Topic 1' belong to?", answers: ["off-page & links", "off-page"] },
        { q: "Type 'target' to confirm the key concept from this topic.", answers: ["target", "layout"] },
      ] },
      { title: "Off-Page & Links: Key Topic 2", body: "PRACTICE EXERCISE 4: TECHNICAL AUDITS 1. How does setting explicit width and height attributes on <img> tags improve CLS?", qs: [
        { q: "What is this topic mainly about? (keyword: attributes)", answers: ["attributes", "audits", "off-page & links: key topic 2", "off-page & links"] },
        { q: "Which level does 'Off-Page & Links: Key Topic 2' belong to?", answers: ["off-page & links", "off-page"] },
        { q: "Type 'audits' to confirm the key concept from this topic.", answers: ["audits", "attributes"] },
      ] },
      { title: "Off-Page & Links: Key Topic 3", body: "List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: causes)", answers: ["causes", "fix", "off-page & links: key topic 3", "off-page & links"] },
        { q: "Which level does 'Off-Page & Links: Key Topic 3' belong to?", answers: ["off-page & links", "off-page"] },
        { q: "Type 'fix' to confirm the key concept from this topic.", answers: ["fix", "causes"] },
      ] },
    ] },
    { title: "Technical SEO", topics: [
      { title: "Technical SEO: Key Topic 1", body: "List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: causes)", answers: ["causes", "fix", "technical seo: key topic 1", "technical seo"] },
        { q: "Which level does 'Technical SEO: Key Topic 1' belong to?", answers: ["technical seo", "technical"] },
        { q: "Type 'fix' to confirm the key concept from this topic.", answers: ["fix", "causes"] },
      ] },
      { title: "Technical SEO: Key Topic 2", body: "List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: causes)", answers: ["causes", "fix", "technical seo: key topic 2", "technical seo"] },
        { q: "Which level does 'Technical SEO: Key Topic 2' belong to?", answers: ["technical seo", "technical"] },
        { q: "Type 'fix' to confirm the key concept from this topic.", answers: ["fix", "causes"] },
      ] },
      { title: "Technical SEO: Key Topic 3", body: "List three technical causes of slow LCP and how to fix each one: CodeLevel SEO Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: causes)", answers: ["causes", "fix", "technical seo: key topic 3", "technical seo"] },
        { q: "Which level does 'Technical SEO: Key Topic 3' belong to?", answers: ["technical seo", "technical"] },
        { q: "Type 'fix' to confirm the key concept from this topic.", answers: ["fix", "causes"] },
      ] },
    ] },
  ],
  "video": [
    { title: "Editing Basics", topics: [
      { title: "Editing Basics: Key Topic 1", body: "CODELEVEL NOTES • VIDEO PRODUCTION & POST-PRODUCTION Complete Video Notes & Practice Guide Technical specifications, storytelling & pacing, audio mixing, color workflow, and export standards with exercises. Topic 1: Resolution, Frame Rates, Codecs & Bitrate Every digital video pipeline balances visual fidelity, motion smoothness, and file size across four core parameters: Resolution (pixel dimensions), Frame Rate (fps), Codec (compression algorithm such as H.264, H.265/HEVC, or Apple ProRes), and Bitrate (data per second in Mbps).", qs: [
        { q: "What is this topic mainly about? (keyword: video)", answers: ["video", "bitrate", "editing basics: key topic 1", "editing basics"] },
        { q: "Which level does 'Editing Basics: Key Topic 1' belong to?", answers: ["editing basics", "editing"] },
        { q: "Type 'bitrate' to confirm the key concept from this topic.", answers: ["bitrate", "video"] },
      ] },
      { title: "Editing Basics: Key Topic 2", body: "Parameter / Standard Technical Details & Common Use 1920×1080 (1080p) / 3840×2160 (4K) Standard 16:9 widescreen aspect ratio; 1080×1920 (9:16) is used for vertical shorts/reels. 24 fps / 30 fps / 60 fps 24 fps gives cinematic motion blur; 30 fps suits tutorials/broadcast; 60+ fps enables smooth slow motion.", qs: [
        { q: "What is this topic mainly about? (keyword: fps)", answers: ["fps", "motion", "editing basics: key topic 2", "editing basics"] },
        { q: "Which level does 'Editing Basics: Key Topic 2' belong to?", answers: ["editing basics", "editing"] },
        { q: "Type 'motion' to confirm the key concept from this topic.", answers: ["motion", "fps"] },
      ] },
      { title: "Editing Basics: Key Topic 3", body: "180-Degree Shutter Rule Set shutter speed to roughly double the frame rate (e.g., 1/50s at 24/25 fps) for natural motion cadence. PRACTICE EXERCISE 1: CAMERA & TIMELINE SPECS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: shutter)", answers: ["shutter", "cadence", "editing basics: key topic 3", "editing basics"] },
        { q: "Which level does 'Editing Basics: Key Topic 3' belong to?", answers: ["editing basics", "editing"] },
        { q: "Type 'cadence' to confirm the key concept from this topic.", answers: ["cadence", "shutter"] },
      ] },
    ] },
    { title: "Cuts & Timeline", topics: [
      { title: "Cuts & Timeline: Key Topic 1", body: "If you record B-roll at 60 fps and play it back inside a 24 fps timeline, what slow- motion percentage do you achieve? Specify the ideal resolution, aspect ratio, frame rate, and shutter speed for a cinematic YouTube tech review: Topic 2: Story Structure, Hooks, A-Roll & B-Roll Pacing Viewer retention depends on structure and visual momentum.", qs: [
        { q: "What is this topic mainly about? (keyword: b-roll)", answers: ["b-roll", "fps", "cuts & timeline: key topic 1", "cuts & timeline"] },
        { q: "Which level does 'Cuts & Timeline: Key Topic 1' belong to?", answers: ["cuts & timeline", "cuts"] },
        { q: "Type 'fps' to confirm the key concept from this topic.", answers: ["fps", "b-roll"] },
      ] },
      { title: "Cuts & Timeline: Key Topic 2", body: "Open with a clear Hook in the first 3–5 seconds, deliver value through structured segments, and maintain engagement by layering B-Roll (cutaway visuals, screen captures, close-ups) over primary spoken A-Roll. CodeLevel Video Notes & Practice Guide Page 1 of 3 J-Cuts & L-Cuts: Overlapping audio before or after a visual cut creates seamless transitions between speakers or scenes.", qs: [
        { q: "What is this topic mainly about? (keyword: a-roll)", answers: ["a-roll", "audio", "cuts & timeline: key topic 2", "cuts & timeline"] },
        { q: "Which level does 'Cuts & Timeline: Key Topic 2' belong to?", answers: ["cuts & timeline", "cuts"] },
        { q: "Type 'audio' to confirm the key concept from this topic.", answers: ["audio", "a-roll"] },
      ] },
      { title: "Cuts & Timeline: Key Topic 3", body: "Pattern Interrupts: Subtle punch-ins (e.g., 100% to 112% scale), lower-thirds, and visual diagrams reset viewer attention. PRACTICE EXERCISE 2: EDITING & PACING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: attention)", answers: ["attention", "diagrams", "cuts & timeline: key topic 3", "cuts & timeline"] },
        { q: "Which level does 'Cuts & Timeline: Key Topic 3' belong to?", answers: ["cuts & timeline", "cuts"] },
        { q: "Type 'diagrams' to confirm the key concept from this topic.", answers: ["diagrams", "attention"] },
      ] },
    ] },
    { title: "Audio & Effects", topics: [
      { title: "Audio & Effects: Key Topic 1", body: "Define the diﬀerence between a J-cut and an L-cut on an editing timeline. Plan a 15-second opening sequence (Hook + Visual B-roll + Audio cue) for a coding tutorial video: Topic 3: Audio Mixing, Levels & Clarity Viewers tolerate average video quality far longer than distorted or muddy audio.", qs: [
        { q: "What is this topic mainly about? (keyword: audio)", answers: ["audio", "video", "audio & effects: key topic 1", "audio & effects"] },
        { q: "Which level does 'Audio & Effects: Key Topic 1' belong to?", answers: ["audio & effects", "audio"] },
        { q: "Type 'video' to confirm the key concept from this topic.", answers: ["video", "audio"] },
      ] },
      { title: "Audio & Effects: Key Topic 2", body: "Record voice close to the microphone in a treated room, apply gentle high-pass filtering (around 80 Hz) to remove rumble, and balance track levels cleanly. Audio Track Type Target Peak / Loudness Guidelines Primary Dialogue / Voiceover Peaks between -12 dB and -6 dB for clear intelligibility without clipping.", qs: [
        { q: "What is this topic mainly about? (keyword: track)", answers: ["track", "apply", "audio & effects: key topic 2", "audio & effects"] },
        { q: "Which level does 'Audio & Effects: Key Topic 2' belong to?", answers: ["audio & effects", "audio"] },
        { q: "Type 'apply' to confirm the key concept from this topic.", answers: ["apply", "track"] },
      ] },
      { title: "Audio & Effects: Key Topic 3", body: "Background Music Ducked under speech around -24 dB to -30 dB so vocals remain dominant. Web Delivery Loudness Target integrated loudness around -14 LUFS with true peak below -1.0 dBTP.", qs: [
        { q: "What is this topic mainly about? (keyword: around)", answers: ["around", "loudness", "audio & effects: key topic 3", "audio & effects"] },
        { q: "Which level does 'Audio & Effects: Key Topic 3' belong to?", answers: ["audio & effects", "audio"] },
        { q: "Type 'loudness' to confirm the key concept from this topic.", answers: ["loudness", "around"] },
      ] },
    ] },
    { title: "Reels & Shorts", topics: [
      { title: "Reels & Shorts: Key Topic 1", body: "PRACTICE EXERCISE 3: AUDIO ENGINEERING 1. What happens when digital audio exceeds 0 dBFS, and why can clipping not be easily repaired in post?", qs: [
        { q: "What is this topic mainly about? (keyword: audio)", answers: ["audio", "clipping", "reels & shorts: key topic 1", "reels & shorts"] },
        { q: "Which level does 'Reels & Shorts: Key Topic 1' belong to?", answers: ["reels & shorts", "reels"] },
        { q: "Type 'clipping' to confirm the key concept from this topic.", answers: ["clipping", "audio"] },
      ] },
      { title: "Reels & Shorts: Key Topic 2", body: "List a 4-step vocal audio chain (order of eﬀects) to polish raw voiceover recordings: CodeLevel Video Notes & Practice Guide Page 2 of 3 Topic 4: Color Correction, Grading & Delivery Settings Always perform Color Correction first (fixing exposure, white balance, and contrast across clips so shots match) before applying creative Color Grading (LUTs, mood tints, and halation). Export master web deliverables in .mp4 container with H.264 video, Rec.", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "correction", "reels & shorts: key topic 2", "reels & shorts"] },
        { q: "Which level does 'Reels & Shorts: Key Topic 2' belong to?", answers: ["reels & shorts", "reels"] },
        { q: "Type 'correction' to confirm the key concept from this topic.", answers: ["correction", "color"] },
      ] },
      { title: "Reels & Shorts: Key Topic 3", body: "709 color space, and AAC 48 kHz / 320 kbps stereo audio. PRACTICE EXERCISE 4: COLOR & FINAL EXPORT 1.", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "aac", "reels & shorts: key topic 3", "reels & shorts"] },
        { q: "Which level does 'Reels & Shorts: Key Topic 3' belong to?", answers: ["reels & shorts", "reels"] },
        { q: "Type 'aac' to confirm the key concept from this topic.", answers: ["aac", "color"] },
      ] },
    ] },
    { title: "Client Project", topics: [
      { title: "Client Project: Key Topic 1", body: "Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "video", "client project: key topic 1", "client project"] },
        { q: "Which level does 'Client Project: Key Topic 1' belong to?", answers: ["client project", "client"] },
        { q: "Type 'video' to confirm the key concept from this topic.", answers: ["video", "color"] },
      ] },
      { title: "Client Project: Key Topic 2", body: "Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "video", "client project: key topic 2", "client project"] },
        { q: "Which level does 'Client Project: Key Topic 2' belong to?", answers: ["client project", "client"] },
        { q: "Type 'video' to confirm the key concept from this topic.", answers: ["video", "color"] },
      ] },
      { title: "Client Project: Key Topic 3", body: "Why must color correction come before applying a creative LUT in the color pipeline? Write a pre-export quality checklist (5 items) to verify before rendering a final client video: CodeLevel Video Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "video", "client project: key topic 3", "client project"] },
        { q: "Which level does 'Client Project: Key Topic 3' belong to?", answers: ["client project", "client"] },
        { q: "Type 'video' to confirm the key concept from this topic.", answers: ["video", "color"] },
      ] },
    ] },
  ],
  "python": [
    { title: "Python Basics", topics: [
      { title: "Python Basics: Key Topic 1", body: "CODELEVEL NOTES • PYTHON PROGRAMMING Complete Python Notes & Practice Guide Core Python syntax, built-in data structures, comprehensions, functions, OOP, file I/O, and exercises after every module. Topic 1: Python Syntax, Dynamic Typing & Core Types Python is a high-level, interpreted language emphasizing readability through significant indentation (4 spaces per block) rather than curly braces.", qs: [
        { q: "What is this topic mainly about? (keyword: python)", answers: ["python", "core", "python basics: key topic 1", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 1' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'core' to confirm the key concept from this topic.", answers: ["core", "python"] },
      ] },
      { title: "Python Basics: Key Topic 2", body: "Variables are dynamically typed references bound to strongly typed objects. course_title = \"Python Mastery\" module_count = 6 pass_rate = 94.5 is_published = True print(f\"{course_title}: {module_count} modules ({pass_rate}% pass rate)\") Built-in Type Properties & Mutability int / float / bool Immutable numeric and logical types; int supports arbitrary precision. str Immutable Unicode character sequence supporting slicing (s[0:4]) and f-strings. NoneType Singleton None representing the absence of a value (test using is None).", qs: [
        { q: "What is this topic mainly about? (keyword: pass)", answers: ["pass", "rate", "python basics: key topic 2", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 2' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'rate' to confirm the key concept from this topic.", answers: ["rate", "pass"] },
      ] },
      { title: "Python Basics: Key Topic 3", body: "PRACTICE EXERCISE 1: VARIABLES, SLICING & OPERATORS 1. What is the diﬀerence between the division operators / and // in Python 3?", qs: [
        { q: "What is this topic mainly about? (keyword: operators)", answers: ["operators", "division", "python basics: key topic 3", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 3' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'division' to confirm the key concept from this topic.", answers: ["division", "operators"] },
      ] },
    ] },
    { title: "Conditions & Loops", topics: [
      { title: "Conditions & Loops: Key Topic 1", body: "Given text = \"CodeLevel\", write an expression to extract \"Level\" using string slicing: CodeLevel Python Notes & Practice Guide Page 1 of 4 Topic 2: Lists, Tuples, Sets & Dictionaries Python's four foundational container structures cover sequential indexing, immutable records, unique membership, and fast key-value lookup. Collection Syntax Ordered / Mutable / Duplicates list [10, 20, 30] Ordered, mutable, allows duplicate items. tuple (10, 20) Ordered, immutable, allows duplicates; hashable if elements are immutable. set {10, 20, 30} Unordered, mutable, strictly unique elements; O(1) average lookup. dict {\"id\": 1, \"name\": \"Sara\"} Insertion-ordered key-value mapping; keys must be unique and hashable. # List and Dictionary Comprehensions nums = [1, 2, 3, 4, 5, 6] even_squares = [n ** 2 for n in nums if n % 2 == 0] square_map = {n: n ** 2 for n in nums} PRACTICE EXERCISE 2: DATA STRUCTURES...", qs: [
        { q: "What is this topic mainly about? (keyword: immutable)", answers: ["immutable", "mutable", "conditions & loops: key topic 1", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 1' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'mutable' to confirm the key concept from this topic.", answers: ["mutable", "immutable"] },
      ] },
      { title: "Conditions & Loops: Key Topic 2", body: "Why does user[\"age\"] raise a KeyError if \"age\" is missing, and which dictionary method safely returns a default value instead? Write a list comprehension that converts words = [\"html\", \"css\", \"python\"] to uppercase: Topic 3: Functions, *args, **kwargs & Decorators Functions are defined with def and support default arguments, keyword arguments, arbitrary positional tuples (*args), and arbitrary keyword dictionaries (**kwargs).", qs: [
        { q: "What is this topic mainly about? (keyword: age)", answers: ["age", "arbitrary", "conditions & loops: key topic 2", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 2' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'arbitrary' to confirm the key concept from this topic.", answers: ["arbitrary", "age"] },
      ] },
      { title: "Conditions & Loops: Key Topic 3", body: "Avoid using mutable objects like [] as default argument values. CodeLevel Python Notes & Practice Guide Page 2 of 4 def calculate_total(price, tax_rate=0.05, *discounts, **metadata): subtotal = price - sum(discounts) total = round(subtotal * (1 + tax_rate), 2) return {\"total\": total, \"meta\": metadata} PRACTICE EXERCISE 3: FUNCTIONS & ARGUMENTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: total)", answers: ["total", "discounts", "conditions & loops: key topic 3", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 3' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'discounts' to confirm the key concept from this topic.", answers: ["discounts", "total"] },
      ] },
    ] },
    { title: "Functions", topics: [
      { title: "Functions: Key Topic 1", body: "Why is def add_item(item, items=[]): considered a classic Python bug? Write a function summarize(*scores) that returns the minimum, maximum, and average of passed numbers: Topic 4: Classes, OOP & Context Managers (with) Python classes encapsulate state and behavior using __init__ as the initializer and explicit self as the first parameter of instance methods.", qs: [
        { q: "What is this topic mainly about? (keyword: classes)", answers: ["classes", "item", "functions: key topic 1", "functions"] },
        { q: "Which level does 'Functions: Key Topic 1' belong to?", answers: ["functions"] },
        { q: "Type 'item' to confirm the key concept from this topic.", answers: ["item", "classes"] },
      ] },
      { title: "Functions: Key Topic 2", body: "Context managers (with) guarantee resource cleanup such as closing files automatically. class Student: def __init__(self, name, grade): self.name = name self.grade = grade def is_passing(self): return self.grade >= 60 with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f: f.write(\"Python practice completed.\\n\") PRACTICE EXERCISE 4: CLASSES & FILE HANDLING 1. What is the purpose of self inside a Python class method?", qs: [
        { q: "What is this topic mainly about? (keyword: self)", answers: ["self", "class", "functions: key topic 2", "functions"] },
        { q: "Which level does 'Functions: Key Topic 2' belong to?", answers: ["functions"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "self"] },
      ] },
      { title: "Functions: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "functions: key topic 3", "functions"] },
        { q: "Which level does 'Functions: Key Topic 3' belong to?", answers: ["functions"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
    { title: "Files & Data", topics: [
      { title: "Files & Data: Key Topic 1", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 1", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 1' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Files & Data: Key Topic 2", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 2", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 2' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Files & Data: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 3", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 3' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
  ],
  "java": [
    { title: "Java Basics", topics: [
      { title: "Java Basics: Key Topic 1", body: "CODELEVEL NOTES • CORE JAVA Complete Java Notes & Practice Guide Detailed core Java concepts, OOP architecture, collections, exception handling, and practice exercises after every topic. Topic 1: Java Execution Model, Types & Variables Java is a strongly typed, class-based, object-oriented programming language designed for portability across platforms (\"Write Once, Run Anywhere\").", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "core", "java basics: key topic 1", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 1' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'core' to confirm the key concept from this topic.", answers: ["core", "java"] },
      ] },
      { title: "Java Basics: Key Topic 2", body: "Java source files (.java) compile into platform-neutral bytecode (.class), which runs on the Java Virtual Machine (JVM). Java separates data types into primitive types (stored directly by value) and reference types (classes, interfaces, arrays, and strings pointing to heap objects). public class Main { public static void main(String[] args) { int age = 22; double price = 19.99; boolean isActive = true; String language = \"Java\"; System.out.println(language + \" v\" + age + \" - $\" + price + \" (\" + isActive + \")\"); } } Type / Concept Details & Memory Behavior int / long 32-bit and 64-bit signed integers; use L suﬃx for long literals. double / float 64-bit and 32-bit IEEE 754 floating-point numbers; double is default for decimals. boolean Holds strictly true or false (not interchangeable with integers).", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "bit", "java basics: key topic 2", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 2' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'bit' to confirm the key concept from this topic.", answers: ["bit", "java"] },
      ] },
      { title: "Java Basics: Key Topic 3", body: "String Immutable reference object representing a sequence of UTF-16 characters. PRACTICE EXERCISE 1: JVM, VARIABLES & TYPES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: characters)", answers: ["characters", "exercise", "java basics: key topic 3", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 3' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'exercise' to confirm the key concept from this topic.", answers: ["exercise", "characters"] },
      ] },
    ] },
    { title: "Control Flow", topics: [
      { title: "Control Flow: Key Topic 1", body: "What is the diﬀerence between Java bytecode and native machine code? Declare a final constant named MAX_USERS set to 100 and print it inside a main method: CodeLevel Java Notes & Practice Guide Page 1 of 5 Topic 2: Control Flow, Loops & Arrays Conditional statements (if-else, switch) direct execution paths based on boolean expressions or values, while loops (for, enhanced for-each, while, do-while) repeat blocks of code.", qs: [
        { q: "What is this topic mainly about? (keyword: code)", answers: ["code", "java", "control flow: key topic 1", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 1' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'java' to confirm the key concept from this topic.", answers: ["java", "code"] },
      ] },
      { title: "Control Flow: Key Topic 2", body: "Arrays in Java have a fixed length once created and store elements of a single type in contiguous or indexed structures. int[] scores = {85, 92, 78, 95}; int total = 0; for (int score : scores) { total += score; } double average = (double) total / scores.length; Enhanced for-each: Clean iteration over arrays and collections when index mutation is not needed. Integer Division Trap: Dividing int by int truncates decimals; cast one operand to double first. break & continue: Exit a loop immediately or skip to the next iteration.", qs: [
        { q: "What is this topic mainly about? (keyword: int)", answers: ["int", "double", "control flow: key topic 2", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 2' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'double' to confirm the key concept from this topic.", answers: ["double", "int"] },
      ] },
      { title: "Control Flow: Key Topic 3", body: "PRACTICE EXERCISE 2: LOOPS & ARRAYS 1. What happens if you access arr[arr.length] on a Java array of size 5?", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "arr", "control flow: key topic 3", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 3' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'arr' to confirm the key concept from this topic.", answers: ["arr", "access"] },
      ] },
    ] },
    { title: "OOP", topics: [
      { title: "OOP: Key Topic 1", body: "Write a loop that prints only even numbers from an integer array int[] nums = {3, 8, 12, 5, 10};: CodeLevel Java Notes & Practice Guide Page 2 of 5 Topic 3: Object-Oriented Programming (OOP) Java enforces object-oriented design through four core pillars: Encapsulation (bundling data and methods while hiding internal state with private fields and public getters/setters), Inheritance (extends), Polymorphism (method overriding and overloading), and Abstraction (abstract classes and interface contracts). public class BankAccount { private final String owner; private double balance; public BankAccount(String owner, double initialBalance) { this.owner = owner; this.balance = Math.max(0, initialBalance); } public void deposit(double amount) { if (amount > 0) { balance += amount; } } public double getBalance() { return balance; } } PRACTICE EXERCISE 3: ENCAPSULATION & INHERITANCE 1. State the...", qs: [
        { q: "What is this topic mainly about? (keyword: public)", answers: ["public", "double", "oop: key topic 1", "oop"] },
        { q: "Which level does 'OOP: Key Topic 1' belong to?", answers: ["oop"] },
        { q: "Type 'double' to confirm the key concept from this topic.", answers: ["double", "public"] },
      ] },
      { title: "OOP: Key Topic 2", body: "Create a subclass SavingsAccount extending BankAccount with an interestRate field: CodeLevel Java Notes & Practice Guide Page 3 of 5 Topic 4: Interfaces, Generics & Collections Framework Interfaces define behavioral contracts that classes implement with implements. Generics (<T>) provide compile-time type safety without casting, and the Collections Framework oﬀers dynamic data structures.", qs: [
        { q: "What is this topic mainly about? (keyword: collections)", answers: ["collections", "framework", "oop: key topic 2", "oop"] },
        { q: "Which level does 'OOP: Key Topic 2' belong to?", answers: ["oop"] },
        { q: "Type 'framework' to confirm the key concept from this topic.", answers: ["framework", "collections"] },
      ] },
      { title: "OOP: Key Topic 3", body: "Collection Type Characteristics & Common Use ArrayList<E> Resizable array preserving insertion order; fast random index access. HashSet<E> Stores unique elements (no duplicates) with fast average lookup via hashing.", qs: [
        { q: "What is this topic mainly about? (keyword: fast)", answers: ["fast", "access", "oop: key topic 3", "oop"] },
        { q: "Which level does 'OOP: Key Topic 3' belong to?", answers: ["oop"] },
        { q: "Type 'access' to confirm the key concept from this topic.", answers: ["access", "fast"] },
      ] },
    ] },
    { title: "Collections", topics: [
      { title: "Collections: Key Topic 1", body: "HashMap<K, V> Stores key-value pairs; each key maps to at most one value. List<String> tasks = new ArrayList<>(); tasks.add(\"Write unit tests\"); tasks.add(\"Review pull request\"); Map<String, Integer> inventory = new HashMap<>(); inventory.put(\"Keyboard\", 45); PRACTICE EXERCISE 4: GENERICS & COLLECTIONS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: hashmap)", answers: ["hashmap", "new", "collections: key topic 1", "collections"] },
        { q: "Which level does 'Collections: Key Topic 1' belong to?", answers: ["collections"] },
        { q: "Type 'new' to confirm the key concept from this topic.", answers: ["new", "hashmap"] },
      ] },
      { title: "Collections: Key Topic 2", body: "Why should you avoid raw types like List list = new ArrayList(); in modern Java? Initialize a Map<String, Double> of course grades, add two entries, and retrieve one value: CodeLevel Java Notes & Practice Guide Page 4 of 5 Topic 5: Exception Handling & Clean Resource Management Exceptions represent runtime anomalies that disrupt normal program flow.", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "list", "collections: key topic 2", "collections"] },
        { q: "Which level does 'Collections: Key Topic 2' belong to?", answers: ["collections"] },
        { q: "Type 'list' to confirm the key concept from this topic.", answers: ["list", "java"] },
      ] },
      { title: "Collections: Key Topic 3", body: "Checked exceptions (such as IOException) must be declared or caught, whereas unchecked exceptions (subclasses of RuntimeException, like NullPointerException) indicate programming errors. try (BufferedReader reader = Files.newBufferedReader(Path.of(\"data.txt\"))) { String line = reader.readLine(); System.out.println(line); } catch (IOException ex) { System.err.println(\"File read failed: \" + ex.getMessage()); } PRACTICE EXERCISE 5: TRY-CATCH & TRY-WITH-RESOURCES 1. How does try-with-resources automatically manage closable objects even when an exception occurs?", qs: [
        { q: "What is this topic mainly about? (keyword: exceptions)", answers: ["exceptions", "ioexception", "collections: key topic 3", "collections"] },
        { q: "Which level does 'Collections: Key Topic 3' belong to?", answers: ["collections"] },
        { q: "Type 'ioexception' to confirm the key concept from this topic.", answers: ["ioexception", "exceptions"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
    ] },
  ],
  "cpp": [
    { title: "C++ Basics", topics: [
      { title: "C++ Basics: Key Topic 1", body: "CODELEVEL NOTES • MODERN C++ (C++17 / C++20) Complete C++ Notes & Practice Guide Compilation pipeline, pointers & references, RAII memory management, STL containers, OOP, and coding exercises. Topic 1: C++ Program Structure, Types & I/O Streams C++ is a statically typed, compiled systems and application language oﬀering direct hardware control alongside zero-overhead abstractions.", qs: [
        { q: "What is this topic mainly about? (keyword: c++)", answers: ["c++", "abstractions", "c++ basics: key topic 1", "c++ basics"] },
        { q: "Which level does 'C++ Basics: Key Topic 1' belong to?", answers: ["c++ basics", "c++"] },
        { q: "Type 'abstractions' to confirm the key concept from this topic.", answers: ["abstractions", "c++"] },
      ] },
      { title: "C++ Basics: Key Topic 2", body: "Source files compile via preprocessing, compilation, assembly, and linking into native machine executables. #include <iostream> #include <string> int main() { std::string course = \"C++ Systems\"; int modules = 12; std::cout << course << \": \" << modules << \" modules\\n\"; return 0; } PRACTICE EXERCISE 1: COMPILATION & BASIC SYNTAX 1. Why is using namespace std; discouraged inside C++ header files (.hpp / .h)?", qs: [
        { q: "What is this topic mainly about? (keyword: modules)", answers: ["modules", "std", "c++ basics: key topic 2", "c++ basics"] },
        { q: "Which level does 'C++ Basics: Key Topic 2' belong to?", answers: ["c++ basics", "c++"] },
        { q: "Type 'std' to confirm the key concept from this topic.", answers: ["std", "modules"] },
      ] },
      { title: "C++ Basics: Key Topic 3", body: "Write a C++ main() function that reads two integers from std::cin and prints their product: Topic 2: Pointers, References & Smart Pointers (RAII) A reference (int& ref = x;) is a non-null alias bound permanently to an existing variable, whereas a pointer (int* ptr = &x;) stores a memory address and can be reassigned or nullptr. Modern C++ manages heap memory via RAII smart pointers (std::unique_ptr, std::shared_ptr) rather than raw new/delete.", qs: [
        { q: "What is this topic mainly about? (keyword: pointers)", answers: ["pointers", "ptr", "c++ basics: key topic 3", "c++ basics"] },
        { q: "Which level does 'C++ Basics: Key Topic 3' belong to?", answers: ["c++ basics", "c++"] },
        { q: "Type 'ptr' to confirm the key concept from this topic.", answers: ["ptr", "pointers"] },
      ] },
    ] },
    { title: "Conditions & Loops", topics: [
      { title: "Conditions & Loops: Key Topic 1", body: "CodeLevel C++ Notes & Practice Guide Page 1 of 3 #include <memory> void increment(int& value) { value += 1; } auto ptr = std::make_unique<int>(42); // automatically freed on scope exit PRACTICE EXERCISE 2: MEMORY & REFERENCES 1. List two key diﬀerences between a C++ pointer (T*) and a C++ reference (T&).", qs: [
        { q: "What is this topic mainly about? (keyword: c++)", answers: ["c++", "int", "conditions & loops: key topic 1", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 1' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'int' to confirm the key concept from this topic.", answers: ["int", "c++"] },
      ] },
      { title: "Conditions & Loops: Key Topic 2", body: "Write a function signature printSummary that accepts a large std::string without copying it and prevents mutation: Topic 3: Classes, Constructors & Polymorphism C++ classes default to private member access and initialize fields eﬃciently via member initializer lists. Runtime polymorphism requires virtual base methods overridden with the override specifier and a virtual base destructor. class Shape { public: virtual double area() const = 0; // pure virtual interface virtual ~Shape() = default; }; class Square : public Shape { double side; public: explicit Square(double s) : side(s) {} double area() const override { return side * side; } }; CodeLevel C++ Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 3: OBJECT-ORIENTED C++ 1.", qs: [
        { q: "What is this topic mainly about? (keyword: virtual)", answers: ["virtual", "double", "conditions & loops: key topic 2", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 2' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'double' to confirm the key concept from this topic.", answers: ["double", "virtual"] },
      ] },
      { title: "Conditions & Loops: Key Topic 3", body: "Why must a polymorphic base class declare a virtual destructor? Implement a Circle class inheriting from Shape above with a radius member and area() method: Topic 4: Standard Template Library (STL) & Algorithms The STL provides generic containers and algorithms separated by iterators.", qs: [
        { q: "What is this topic mainly about? (keyword: algorithms)", answers: ["algorithms", "class", "conditions & loops: key topic 3", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 3' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "algorithms"] },
      ] },
    ] },
    { title: "Functions & Arrays", topics: [
      { title: "Functions & Arrays: Key Topic 1", body: "STL Container Underlying Structure & Complexity std::vector<T> Contiguous dynamic array; O(1) random access and amortized O(1) push_back. std::unordered_map<K, V> Hash table with average O(1) lookup, insertion, and deletion. std::map<K, V> Balanced red-black tree keeping keys sorted with O(log n) operations. PRACTICE EXERCISE 4: STL CONTAINERS & LOOPS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "map", "functions & arrays: key topic 1", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 1' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'map' to confirm the key concept from this topic.", answers: ["map", "std"] },
      ] },
      { title: "Functions & Arrays: Key Topic 2", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "functions & arrays: key topic 2", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 2' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
      { title: "Functions & Arrays: Key Topic 3", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "functions & arrays: key topic 3", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 3' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
    ] },
    { title: "Pointers & OOP", topics: [
      { title: "Pointers & OOP: Key Topic 1", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "pointers & oop: key topic 1", "pointers & oop"] },
        { q: "Which level does 'Pointers & OOP: Key Topic 1' belong to?", answers: ["pointers & oop", "pointers"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
      { title: "Pointers & OOP: Key Topic 2", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "pointers & oop: key topic 2", "pointers & oop"] },
        { q: "Which level does 'Pointers & OOP: Key Topic 2' belong to?", answers: ["pointers & oop", "pointers"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
      { title: "Pointers & OOP: Key Topic 3", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "pointers & oop: key topic 3", "pointers & oop"] },
        { q: "Which level does 'Pointers & OOP: Key Topic 3' belong to?", answers: ["pointers & oop", "pointers"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "When would you choose std::vector over std::list for sequential storage? Write a range-based for loop using std::sort and std::vector<int> to sort and print numbers ascending: CodeLevel C++ Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: std)", answers: ["std", "sort", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'sort' to confirm the key concept from this topic.", answers: ["sort", "std"] },
      ] },
    ] },
  ],
  "bootstrap": [
    { title: "Bootstrap Intro", topics: [
      { title: "Bootstrap Intro: Key Topic 1", body: "CODELEVEL NOTES • BOOTSTRAP 5 FRAMEWORK Complete Bootstrap Notes & Practice Guide 12-column responsive grid system, spacing & display utilities, UI components, interactive JS plugins, and exercises.", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "column", "bootstrap intro: key topic 1", "bootstrap intro"] },
        { q: "Which level does 'Bootstrap Intro: Key Topic 1' belong to?", answers: ["bootstrap intro", "bootstrap"] },
        { q: "Type 'column' to confirm the key concept from this topic.", answers: ["column", "bootstrap"] },
      ] },
      { title: "Bootstrap Intro: Key Topic 2", body: "Topic 1: The 12-Column Responsive Grid System Bootstrap 5 builds responsive layouts using Flexbox containers, rows, and a 12-column grid across six breakpoints (xs, sm, md, lg, xl, xxl).", qs: [
        { q: "What is this topic mainly about? (keyword: column)", answers: ["column", "grid", "bootstrap intro: key topic 2", "bootstrap intro"] },
        { q: "Which level does 'Bootstrap Intro: Key Topic 2' belong to?", answers: ["bootstrap intro", "bootstrap"] },
        { q: "Type 'grid' to confirm the key concept from this topic.", answers: ["grid", "column"] },
      ] },
      { title: "Bootstrap Intro: Key Topic 3", body: "Always place columns (.col-*) as direct children of .row inside a .container or .container-fluid. <div class=\"container my-4\"> <div class=\"row g-3\"> <div class=\"col-12 col-md-8\">Main Article (8 cols on md+)</div> <div class=\"col-12 col-md-4\">Sidebar (4 cols on md+)</div> </div> </div> PRACTICE EXERCISE 1: GRID MATH & BREAKPOINTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: div)", answers: ["div", "class", "bootstrap intro: key topic 3", "bootstrap intro"] },
        { q: "Which level does 'Bootstrap Intro: Key Topic 3' belong to?", answers: ["bootstrap intro", "bootstrap"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "div"] },
      ] },
    ] },
    { title: "Grid & Layout", topics: [
      { title: "Grid & Layout: Key Topic 1", body: "What happens in Bootstrap when columns inside a single .row add up to more than 12 (e.g., two .col-8 divs)?", qs: [
        { q: "What is this topic mainly about? (keyword: add)", answers: ["add", "bootstrap", "grid & layout: key topic 1", "grid & layout"] },
        { q: "Which level does 'Grid & Layout: Key Topic 1' belong to?", answers: ["grid & layout", "grid"] },
        { q: "Type 'bootstrap' to confirm the key concept from this topic.", answers: ["bootstrap", "add"] },
      ] },
      { title: "Grid & Layout: Key Topic 2", body: "Write a Bootstrap grid row containing 4 equal cards on desktop (lg), 2 cards per row on tablet (md), and 1 per row on mobile: Topic 2: Spacing, Display & Flexbox Utilities Bootstrap spacing utilities follow the syntax {property}{sides}-{size} where m is margin, p is padding, sides are t, b, s, e, x, y, and sizes range from 0 to 5 (plus auto).", qs: [
        { q: "What is this topic mainly about? (keyword: row)", answers: ["row", "bootstrap", "grid & layout: key topic 2", "grid & layout"] },
        { q: "Which level does 'Grid & Layout: Key Topic 2' belong to?", answers: ["grid & layout", "grid"] },
        { q: "Type 'bootstrap' to confirm the key concept from this topic.", answers: ["bootstrap", "row"] },
      ] },
      { title: "Grid & Layout: Key Topic 3", body: "CodeLevel Bootstrap Notes & Practice Guide Page 1 of 2 Utility Class CSS Eﬀect d-flex justify-content-between align-items-center Creates a horizontal Flexbox container with space- between and vertical centering. ms-auto / me-3 Logical start/end margins (RTL-friendly replacements for left/right). d-none d-lg-block Hides an element on smaller screens and displays it as block on lg and above.", qs: [
        { q: "What is this topic mainly about? (keyword: above)", answers: ["above", "align-items-center", "grid & layout: key topic 3", "grid & layout"] },
        { q: "Which level does 'Grid & Layout: Key Topic 3' belong to?", answers: ["grid & layout", "grid"] },
        { q: "Type 'align-items-center' to confirm the key concept from this topic.", answers: ["align-items-center", "above"] },
      ] },
    ] },
    { title: "Components", topics: [
      { title: "Components: Key Topic 1", body: "PRACTICE EXERCISE 2: UTILITY CLASSES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: classes)", answers: ["classes", "exercise", "components: key topic 1", "components"] },
        { q: "Which level does 'Components: Key Topic 1' belong to?", answers: ["components"] },
        { q: "Type 'exercise' to confirm the key concept from this topic.", answers: ["exercise", "classes"] },
      ] },
      { title: "Components: Key Topic 2", body: "Why did Bootstrap 5 replace ml-* and mr-* with ms-* and me-*?", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "did", "components: key topic 2", "components"] },
        { q: "Which level does 'Components: Key Topic 2' belong to?", answers: ["components"] },
        { q: "Type 'did' to confirm the key concept from this topic.", answers: ["did", "bootstrap"] },
      ] },
      { title: "Components: Key Topic 3", body: "Write a Bootstrap badge and alert banner using contextual classes (bg-success, alert-warning): Topic 3: Prebuilt Components & Data Attributes Bootstrap ships accessible components (Navbar, Card, Modal, Accordion, Form Controls) powered declaratively via data-bs-* attributes without writing custom JavaScript. <button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs- target=\"#signupModal\"> Open Signup </button> PRACTICE EXERCISE 3: INTERACTIVE COMPONENTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: button)", answers: ["button", "components", "components: key topic 3"] },
        { q: "Which level does 'Components: Key Topic 3' belong to?", answers: ["components"] },
        { q: "Type 'components' to confirm the key concept from this topic.", answers: ["components", "button"] },
      ] },
    ] },
    { title: "Forms & Navbar", topics: [
      { title: "Forms & Navbar: Key Topic 1", body: "Which two data-bs-* attributes connect a trigger button to a collapsible menu or modal dialog?", qs: [
        { q: "What is this topic mainly about? (keyword: attributes)", answers: ["attributes", "button", "forms & navbar: key topic 1", "forms & navbar"] },
        { q: "Which level does 'Forms & Navbar: Key Topic 1' belong to?", answers: ["forms & navbar", "forms"] },
        { q: "Type 'button' to confirm the key concept from this topic.", answers: ["button", "attributes"] },
      ] },
      { title: "Forms & Navbar: Key Topic 2", body: "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "card", "forms & navbar: key topic 2", "forms & navbar"] },
        { q: "Which level does 'Forms & Navbar: Key Topic 2' belong to?", answers: ["forms & navbar", "forms"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "bootstrap"] },
      ] },
      { title: "Forms & Navbar: Key Topic 3", body: "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "card", "forms & navbar: key topic 3", "forms & navbar"] },
        { q: "Which level does 'Forms & Navbar: Key Topic 3' belong to?", answers: ["forms & navbar", "forms"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "bootstrap"] },
      ] },
    ] },
    { title: "Real Website", topics: [
      { title: "Real Website: Key Topic 1", body: "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "card", "real website: key topic 1", "real website"] },
        { q: "Which level does 'Real Website: Key Topic 1' belong to?", answers: ["real website", "real"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "bootstrap"] },
      ] },
      { title: "Real Website: Key Topic 2", body: "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "card", "real website: key topic 2", "real website"] },
        { q: "Which level does 'Real Website: Key Topic 2' belong to?", answers: ["real website", "real"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "bootstrap"] },
      ] },
      { title: "Real Website: Key Topic 3", body: "Write a Bootstrap card component (.card, .card-body, .card-title, .card-text) with a primary button: CodeLevel Bootstrap Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: bootstrap)", answers: ["bootstrap", "card", "real website: key topic 3", "real website"] },
        { q: "Which level does 'Real Website: Key Topic 3' belong to?", answers: ["real website", "real"] },
        { q: "Type 'card' to confirm the key concept from this topic.", answers: ["card", "bootstrap"] },
      ] },
    ] },
  ],
  "excel": [
    { title: "Word", topics: [
      { title: "Word: Key Topic 1", body: "CODELEVEL NOTES • MICROSOFT EXCEL & SPREADSHEET MODELING Complete Excel Notes & Practice Guide Cell referencing, logical & conditional formulas, XLOOKUP / INDEX-MATCH, PivotTables, and hands-on formula exercises. Topic 1: Cell Referencing & Core Calculation Formulas Every Excel formula begins with =.", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "cell", "word: key topic 1", "word"] },
        { q: "Which level does 'Word: Key Topic 1' belong to?", answers: ["word"] },
        { q: "Type 'cell' to confirm the key concept from this topic.", answers: ["cell", "excel"] },
      ] },
      { title: "Word: Key Topic 2", body: "Understanding how references behave when copied across rows and columns prevents broken financial and analytical models. Reference Type Example & Copy Behavior Relative Reference A2 — shifts both row and column automatically when dragged/copied.", qs: [
        { q: "What is this topic mainly about? (keyword: copied)", answers: ["copied", "reference", "word: key topic 2", "word"] },
        { q: "Which level does 'Word: Key Topic 2' belong to?", answers: ["word"] },
        { q: "Type 'reference' to confirm the key concept from this topic.", answers: ["reference", "copied"] },
      ] },
      { title: "Word: Key Topic 3", body: "Absolute Reference $A$2 — locks both column A and row 2 (ideal for tax rates or fixed assumptions). Mixed Reference $A2 (locks column) or A$2 (locks row) for two-way sensitivity tables.", qs: [
        { q: "What is this topic mainly about? (keyword: locks)", answers: ["locks", "column", "word: key topic 3", "word"] },
        { q: "Which level does 'Word: Key Topic 3' belong to?", answers: ["word"] },
        { q: "Type 'column' to confirm the key concept from this topic.", answers: ["column", "locks"] },
      ] },
    ] },
    { title: "Excel Basics", topics: [
      { title: "Excel Basics: Key Topic 1", body: "PRACTICE EXERCISE 1: REFERENCES & CORE FUNCTIONS 1. If cell C2 contains =B2*$F$1 and is copied down to C5, what does the formula become?", qs: [
        { q: "What is this topic mainly about? (keyword: become)", answers: ["become", "cell", "excel basics: key topic 1", "excel basics"] },
        { q: "Which level does 'Excel Basics: Key Topic 1' belong to?", answers: ["excel basics", "excel"] },
        { q: "Type 'cell' to confirm the key concept from this topic.", answers: ["cell", "become"] },
      ] },
      { title: "Excel Basics: Key Topic 2", body: "Write an Excel formula in D2 that calculates total price (B2 * C2) and wraps it in IFERROR to return 0 on error: Topic 2: Logical & Conditional Aggregation Functions Decision logic and filtered summaries rely on IF, AND, OR, COUNTIFS, SUMIFS, and AVERAGEIFS. =IF(AND(B2>=50, C2>=75), \"Certified\", \"Pending\") =SUMIFS(D2:D100, A2:A100, \"North\", C2:C100, \">500\") CodeLevel Excel Notes & Practice Guide Page 1 of 3 PRACTICE EXERCISE 2: CONDITIONAL LOGIC 1. What is the argument order diﬀerence between SUMIF and SUMIFS?", qs: [
        { q: "What is this topic mainly about? (keyword: sumifs)", answers: ["sumifs", "conditional", "excel basics: key topic 2", "excel basics"] },
        { q: "Which level does 'Excel Basics: Key Topic 2' belong to?", answers: ["excel basics", "excel"] },
        { q: "Type 'conditional' to confirm the key concept from this topic.", answers: ["conditional", "sumifs"] },
      ] },
      { title: "Excel Basics: Key Topic 3", body: "Write a COUNTIFS formula counting rows where Region (A2:A50) is \"Lahore\" and Status (B2:B50) is \"Paid\": Topic 3: Modern Lookups (XLOOKUP & INDEX-MATCH) XLOOKUP replaces legacy VLOOKUP by searching left or right, defaulting to exact match, and oﬀering a built-in if_not_found fallback. =XLOOKUP(E2, A2:A200, C2:C200, \"Not Found\") =INDEX(C2:C200, MATCH(E2, A2:A200, 0)) PRACTICE EXERCISE 3: LOOKUP FORMULAS 1. Give two reasons why XLOOKUP is safer and more flexible than VLOOKUP.", qs: [
        { q: "What is this topic mainly about? (keyword: xlookup)", answers: ["xlookup", "a200", "excel basics: key topic 3", "excel basics"] },
        { q: "Which level does 'Excel Basics: Key Topic 3' belong to?", answers: ["excel basics", "excel"] },
        { q: "Type 'a200' to confirm the key concept from this topic.", answers: ["a200", "xlookup"] },
      ] },
    ] },
    { title: "Excel Formulas", topics: [
      { title: "Excel Formulas: Key Topic 1", body: "Write an XLOOKUP formula searching for employee ID G2 in A2:A50 and returning their department from D2:D50: Topic 4: Excel Tables, Data Validation & PivotTables Convert raw ranges into structured Excel Tables (Ctrl + T) for automatic formula expansion and readable structured references (e.g., =SUM(Sales[Revenue])). Use Data Validation for dropdown lists and PivotTables to slice multi-thousand-row datasets interactively by Rows, Columns, Values, and Filters.", qs: [
        { q: "What is this topic mainly about? (keyword: data)", answers: ["data", "excel", "excel formulas: key topic 1", "excel formulas"] },
        { q: "Which level does 'Excel Formulas: Key Topic 1' belong to?", answers: ["excel formulas", "excel"] },
        { q: "Type 'excel' to confirm the key concept from this topic.", answers: ["excel", "data"] },
      ] },
      { title: "Excel Formulas: Key Topic 2", body: "CodeLevel Excel Notes & Practice Guide Page 2 of 3 PRACTICE EXERCISE 4: DATA MODELING & PIVOTTABLES 1. In a PivotTable, which field area should contain numeric metrics like Sales Amount versus categorical fields like Month?", qs: [
        { q: "What is this topic mainly about? (keyword: like)", answers: ["like", "practice", "excel formulas: key topic 2", "excel formulas"] },
        { q: "Which level does 'Excel Formulas: Key Topic 2' belong to?", answers: ["excel formulas", "excel"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "like"] },
      ] },
      { title: "Excel Formulas: Key Topic 3", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "excel formulas: key topic 3", "excel formulas"] },
        { q: "Which level does 'Excel Formulas: Key Topic 3' belong to?", answers: ["excel formulas", "excel"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
    ] },
    { title: "PowerPoint", topics: [
      { title: "PowerPoint: Key Topic 1", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "powerpoint: key topic 1", "powerpoint"] },
        { q: "Which level does 'PowerPoint: Key Topic 1' belong to?", answers: ["powerpoint"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
      { title: "PowerPoint: Key Topic 2", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "powerpoint: key topic 2", "powerpoint"] },
        { q: "Which level does 'PowerPoint: Key Topic 2' belong to?", answers: ["powerpoint"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
      { title: "PowerPoint: Key Topic 3", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "powerpoint: key topic 3", "powerpoint"] },
        { q: "Which level does 'PowerPoint: Key Topic 3' belong to?", answers: ["powerpoint"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
    ] },
    { title: "Office Project", topics: [
      { title: "Office Project: Key Topic 1", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "office project: key topic 1", "office project"] },
        { q: "Which level does 'Office Project: Key Topic 1' belong to?", answers: ["office project", "office"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
      { title: "Office Project: Key Topic 2", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "office project: key topic 2", "office project"] },
        { q: "Which level does 'Office Project: Key Topic 2' belong to?", answers: ["office project", "office"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
      { title: "Office Project: Key Topic 3", body: "List three steps to clean a messy CSV import in Excel before building a PivotTable summary: CodeLevel Excel Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: excel)", answers: ["excel", "building", "office project: key topic 3", "office project"] },
        { q: "Which level does 'Office Project: Key Topic 3' belong to?", answers: ["office project", "office"] },
        { q: "Type 'building' to confirm the key concept from this topic.", answers: ["building", "excel"] },
      ] },
    ] },
  ],
  "computer": [
    { title: "Computer Intro", topics: [
      { title: "Computer Intro: Key Topic 1", body: "Computer Basics Notes Computer Basics Notes Chapter 1: Computer Intro - A computer is an electronic machine that processes data into inform Chapter 2: Windows and Files - Use File Explorer to manage folders and files.", qs: [
        { q: "What is this topic mainly about? (keyword: computer)", answers: ["computer", "basics", "computer intro: key topic 1", "computer intro"] },
        { q: "Which level does 'Computer Intro: Key Topic 1' belong to?", answers: ["computer intro", "computer"] },
        { q: "Type 'basics' to confirm the key concept from this topic.", answers: ["basics", "computer"] },
      ] },
      { title: "Computer Intro: Key Topic 2", body: "You can copy, pas Chapter 3: Typing - Learn home row keys, proper posture, and practice daily to improve typing s Chapter 4: Internet and Email - Use browsers to search safely.", qs: [
        { q: "What is this topic mainly about? (keyword: typing)", answers: ["typing", "browsers", "computer intro: key topic 2", "computer intro"] },
        { q: "Which level does 'Computer Intro: Key Topic 2' belong to?", answers: ["computer intro", "computer"] },
        { q: "Type 'browsers' to confirm the key concept from this topic.", answers: ["browsers", "typing"] },
      ] },
      { title: "Computer Intro: Key Topic 3", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "computer intro: key topic 3", "computer intro"] },
        { q: "Which level does 'Computer Intro: Key Topic 3' belong to?", answers: ["computer intro", "computer"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
    ] },
    { title: "Windows & Files", topics: [
      { title: "Windows & Files: Key Topic 1", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "windows & files: key topic 1", "windows & files"] },
        { q: "Which level does 'Windows & Files: Key Topic 1' belong to?", answers: ["windows & files", "windows"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Windows & Files: Key Topic 2", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "windows & files: key topic 2", "windows & files"] },
        { q: "Which level does 'Windows & Files: Key Topic 2' belong to?", answers: ["windows & files", "windows"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Windows & Files: Key Topic 3", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "windows & files: key topic 3", "windows & files"] },
        { q: "Which level does 'Windows & Files: Key Topic 3' belong to?", answers: ["windows & files", "windows"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
    ] },
    { title: "Typing", topics: [
      { title: "Typing: Key Topic 1", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "typing: key topic 1", "typing"] },
        { q: "Which level does 'Typing: Key Topic 1' belong to?", answers: ["typing"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Typing: Key Topic 2", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "typing: key topic 2", "typing"] },
        { q: "Which level does 'Typing: Key Topic 2' belong to?", answers: ["typing"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Typing: Key Topic 3", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "typing: key topic 3", "typing"] },
        { q: "Which level does 'Typing: Key Topic 3' belong to?", answers: ["typing"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
    ] },
    { title: "Internet & Email", topics: [
      { title: "Internet & Email: Key Topic 1", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "internet & email: key topic 1", "internet & email"] },
        { q: "Which level does 'Internet & Email: Key Topic 1' belong to?", answers: ["internet & email", "internet"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Internet & Email: Key Topic 2", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "internet & email: key topic 2", "internet & email"] },
        { q: "Which level does 'Internet & Email: Key Topic 2' belong to?", answers: ["internet & email", "internet"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Internet & Email: Key Topic 3", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "internet & email: key topic 3", "internet & email"] },
        { q: "Which level does 'Internet & Email: Key Topic 3' belong to?", answers: ["internet & email", "internet"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
    ] },
    { title: "Safety & Tips", topics: [
      { title: "Safety & Tips: Key Topic 1", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "safety & tips: key topic 1", "safety & tips"] },
        { q: "Which level does 'Safety & Tips: Key Topic 1' belong to?", answers: ["safety & tips", "safety"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Safety & Tips: Key Topic 2", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "safety & tips: key topic 2", "safety & tips"] },
        { q: "Which level does 'Safety & Tips: Key Topic 2' belong to?", answers: ["safety & tips", "safety"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
      { title: "Safety & Tips: Key Topic 3", body: "Email needs a subject, clear mes Chapter 5: Safety and Tips - Use strong passwords, update software, avoid suspicious links, and", qs: [
        { q: "What is this topic mainly about? (keyword: avoid)", answers: ["avoid", "clear", "safety & tips: key topic 3", "safety & tips"] },
        { q: "Which level does 'Safety & Tips: Key Topic 3' belong to?", answers: ["safety & tips", "safety"] },
        { q: "Type 'clear' to confirm the key concept from this topic.", answers: ["clear", "avoid"] },
      ] },
    ] },
  ],
  "math": [
    { title: "Number Basics", topics: [
      { title: "Number Basics: Key Topic 1", body: "Mathematics Notes Mathematics Notes Chapter 1: Number Basics - Integers, fractions, decimals, and percentages are core number types Chapter 2: Algebra - Variables represent unknown values.", qs: [
        { q: "What is this topic mainly about? (keyword: mathematics)", answers: ["mathematics", "number", "number basics: key topic 1", "number basics"] },
        { q: "Which level does 'Number Basics: Key Topic 1' belong to?", answers: ["number basics", "number"] },
        { q: "Type 'number' to confirm the key concept from this topic.", answers: ["number", "mathematics"] },
      ] },
      { title: "Number Basics: Key Topic 2", body: "Solve equations by keeping both sides Chapter 3: Geometry - Study shapes, angles, perimeter, and area.", qs: [
        { q: "What is this topic mainly about? (keyword: angles)", answers: ["angles", "area", "number basics: key topic 2", "number basics"] },
        { q: "Which level does 'Number Basics: Key Topic 2' belong to?", answers: ["number basics", "number"] },
        { q: "Type 'area' to confirm the key concept from this topic.", answers: ["area", "angles"] },
      ] },
      { title: "Number Basics: Key Topic 3", body: "Common shapes include triangle Chapter 4: Trigonometry - Sin, cos, and tan relate angles to sides in right triangles.", qs: [
        { q: "What is this topic mainly about? (keyword: angles)", answers: ["angles", "common", "number basics: key topic 3", "number basics"] },
        { q: "Which level does 'Number Basics: Key Topic 3' belong to?", answers: ["number basics", "number"] },
        { q: "Type 'common' to confirm the key concept from this topic.", answers: ["common", "angles"] },
      ] },
    ] },
    { title: "Algebra", topics: [
      { title: "Algebra: Key Topic 1", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "algebra: key topic 1", "algebra"] },
        { q: "Which level does 'Algebra: Key Topic 1' belong to?", answers: ["algebra"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Algebra: Key Topic 2", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "algebra: key topic 2", "algebra"] },
        { q: "Which level does 'Algebra: Key Topic 2' belong to?", answers: ["algebra"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Algebra: Key Topic 3", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "algebra: key topic 3", "algebra"] },
        { q: "Which level does 'Algebra: Key Topic 3' belong to?", answers: ["algebra"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
    ] },
    { title: "Geometry", topics: [
      { title: "Geometry: Key Topic 1", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "geometry: key topic 1", "geometry"] },
        { q: "Which level does 'Geometry: Key Topic 1' belong to?", answers: ["geometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Geometry: Key Topic 2", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "geometry: key topic 2", "geometry"] },
        { q: "Which level does 'Geometry: Key Topic 2' belong to?", answers: ["geometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Geometry: Key Topic 3", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "geometry: key topic 3", "geometry"] },
        { q: "Which level does 'Geometry: Key Topic 3' belong to?", answers: ["geometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
    ] },
    { title: "Trigonometry", topics: [
      { title: "Trigonometry: Key Topic 1", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "trigonometry: key topic 1", "trigonometry"] },
        { q: "Which level does 'Trigonometry: Key Topic 1' belong to?", answers: ["trigonometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Trigonometry: Key Topic 2", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "trigonometry: key topic 2", "trigonometry"] },
        { q: "Which level does 'Trigonometry: Key Topic 2' belong to?", answers: ["trigonometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Trigonometry: Key Topic 3", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "trigonometry: key topic 3", "trigonometry"] },
        { q: "Which level does 'Trigonometry: Key Topic 3' belong to?", answers: ["trigonometry"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
    ] },
    { title: "Practice Papers", topics: [
      { title: "Practice Papers: Key Topic 1", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "practice papers: key topic 1", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 1' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Practice Papers: Key Topic 2", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "practice papers: key topic 2", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 2' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
      { title: "Practice Papers: Key Topic 3", body: "Chapter 5: Practice - Solve problems step by step, check units, and verify answers.", qs: [
        { q: "What is this topic mainly about? (keyword: step)", answers: ["step", "answers", "practice papers: key topic 3", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 3' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'answers' to confirm the key concept from this topic.", answers: ["answers", "step"] },
      ] },
    ] },
  ],
  "physics": [
    { title: "Units & Measurement", topics: [
      { title: "Units & Measurement: Key Topic 1", body: "Physics Notes Physics Notes Chapter 1: Units and Measurement - SI units include meter, kilogram, and second.", qs: [
        { q: "What is this topic mainly about? (keyword: physics)", answers: ["physics", "units", "units & measurement: key topic 1", "units & measurement"] },
        { q: "Which level does 'Units & Measurement: Key Topic 1' belong to?", answers: ["units & measurement", "units"] },
        { q: "Type 'units' to confirm the key concept from this topic.", answers: ["units", "physics"] },
      ] },
      { title: "Units & Measurement: Key Topic 2", body: "Accurate measu Chapter 2: Motion - Speed is distance over time.", qs: [
        { q: "What is this topic mainly about? (keyword: accurate)", answers: ["accurate", "distance", "units & measurement: key topic 2", "units & measurement"] },
        { q: "Which level does 'Units & Measurement: Key Topic 2' belong to?", answers: ["units & measurement", "units"] },
        { q: "Type 'distance' to confirm the key concept from this topic.", answers: ["distance", "accurate"] },
      ] },
      { title: "Units & Measurement: Key Topic 3", body: "Velocity includes direction; acceleration is c Chapter 3: Force and Energy - Newton’s laws explain motion.", qs: [
        { q: "What is this topic mainly about? (keyword: acceleration)", answers: ["acceleration", "direction", "units & measurement: key topic 3", "units & measurement"] },
        { q: "Which level does 'Units & Measurement: Key Topic 3' belong to?", answers: ["units & measurement", "units"] },
        { q: "Type 'direction' to confirm the key concept from this topic.", answers: ["direction", "acceleration"] },
      ] },
    ] },
    { title: "Motion", topics: [
      { title: "Motion: Key Topic 1", body: "Work and energy describe how forces Chapter 4: Waves and Light - Waves carry energy.", qs: [
        { q: "What is this topic mainly about? (keyword: energy)", answers: ["energy", "waves", "motion: key topic 1", "motion"] },
        { q: "Which level does 'Motion: Key Topic 1' belong to?", answers: ["motion"] },
        { q: "Type 'waves' to confirm the key concept from this topic.", answers: ["waves", "energy"] },
      ] },
      { title: "Motion: Key Topic 2", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "motion: key topic 2", "motion"] },
        { q: "Which level does 'Motion: Key Topic 2' belong to?", answers: ["motion"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Motion: Key Topic 3", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "motion: key topic 3", "motion"] },
        { q: "Which level does 'Motion: Key Topic 3' belong to?", answers: ["motion"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
    ] },
    { title: "Force & Energy", topics: [
      { title: "Force & Energy: Key Topic 1", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "force & energy: key topic 1", "force & energy"] },
        { q: "Which level does 'Force & Energy: Key Topic 1' belong to?", answers: ["force & energy", "force"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Force & Energy: Key Topic 2", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "force & energy: key topic 2", "force & energy"] },
        { q: "Which level does 'Force & Energy: Key Topic 2' belong to?", answers: ["force & energy", "force"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Force & Energy: Key Topic 3", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "force & energy: key topic 3", "force & energy"] },
        { q: "Which level does 'Force & Energy: Key Topic 3' belong to?", answers: ["force & energy", "force"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
    ] },
    { title: "Waves & Light", topics: [
      { title: "Waves & Light: Key Topic 1", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "waves & light: key topic 1", "waves & light"] },
        { q: "Which level does 'Waves & Light: Key Topic 1' belong to?", answers: ["waves & light", "waves"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Waves & Light: Key Topic 2", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "waves & light: key topic 2", "waves & light"] },
        { q: "Which level does 'Waves & Light: Key Topic 2' belong to?", answers: ["waves & light", "waves"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Waves & Light: Key Topic 3", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "waves & light: key topic 3", "waves & light"] },
        { q: "Which level does 'Waves & Light: Key Topic 3' belong to?", answers: ["waves & light", "waves"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
    ] },
    { title: "Practice Papers", topics: [
      { title: "Practice Papers: Key Topic 1", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "practice papers: key topic 1", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 1' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Practice Papers: Key Topic 2", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "practice papers: key topic 2", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 2' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
      { title: "Practice Papers: Key Topic 3", body: "Light can reflect and refract; sound is a mech Chapter 5: Practice - Use formulas carefully, identify known values, and solve with correct uni", qs: [
        { q: "What is this topic mainly about? (keyword: carefully)", answers: ["carefully", "correct", "practice papers: key topic 3", "practice papers"] },
        { q: "Which level does 'Practice Papers: Key Topic 3' belong to?", answers: ["practice papers", "practice"] },
        { q: "Type 'correct' to confirm the key concept from this topic.", answers: ["correct", "carefully"] },
      ] },
    ] },
  ],
  "html": [
    { title: "HTML Intro", topics: [
      { title: "HTML Intro: Key Topic 1", body: "WEB DEVELOPMENT FUNDAMENTALS • WORKBOOK Complete HTML5 Reference & Practice Guide Detailed conceptual explanations, syntax structures, and hands-on coding exercises after every module. Topic 1: HTML Document Structure & Anatomy HyperText Markup Language (HTML) is the foundational language used to structure content on the web.", qs: [
        { q: "What is this topic mainly about? (keyword: html)", answers: ["html", "language", "html intro: key topic 1", "html intro"] },
        { q: "Which level does 'HTML Intro: Key Topic 1' belong to?", answers: ["html intro", "html"] },
        { q: "Type 'language' to confirm the key concept from this topic.", answers: ["language", "html"] },
      ] },
      { title: "HTML Intro: Key Topic 2", body: "Every HTML document consists of nested elements defined by opening and closing tags (e.g., <p>Content</p>), along with self-closing void elements such as <br>, <hr>, and <img>. A valid HTML5 document always begins with a document type declaration followed by the root element, which splits into metadata (<head>) and visible page content (<body>). <!DOCTYPE html> <html lang=\"en\"> <head> <meta charset=\"UTF-8\"> <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> <title>My First Web Page</title> </head> <body> <h1>Welcome to HTML5</h1> <p>This paragraph is rendered inside the browser viewport.</p> </body> </html> Component Role & Purpose <!DOCTYPE html> Instructs the web browser to render the document in standard HTML5 mode. <html lang=\"en\"> The root wrapper element; the lang attribute declares the primary language for accessibility and search engines. <head> Contains...", qs: [
        { q: "What is this topic mainly about? (keyword: html)", answers: ["html", "body", "html intro: key topic 2", "html intro"] },
        { q: "Which level does 'HTML Intro: Key Topic 2' belong to?", answers: ["html intro", "html"] },
        { q: "Type 'body' to confirm the key concept from this topic.", answers: ["body", "html"] },
      ] },
      { title: "HTML Intro: Key Topic 3", body: "Complete HTML5 Reference & Practice Guide Page 1 of 6 PRACTICE EXERCISE 1: DOCUMENT SKELETON 1. Identify the two errors in this snippet: <head><title>Home</head></title> and <body><meta charset=\"UTF-8\"></body>.", qs: [
        { q: "What is this topic mainly about? (keyword: body)", answers: ["body", "head", "html intro: key topic 3", "html intro"] },
        { q: "Which level does 'HTML Intro: Key Topic 3' belong to?", answers: ["html intro", "html"] },
        { q: "Type 'head' to confirm the key concept from this topic.", answers: ["head", "body"] },
      ] },
    ] },
    { title: "Tags & Text", topics: [
      { title: "Tags & Text: Key Topic 1", body: "Write a complete minimal HTML5 boilerplate with the title \"Portfolio\" and an <h1> heading saying \"Hello World\": Topic 2: Text Formatting, Headings & Lists HTML provides six levels of headings (<h1> through <h6>) to establish a logical outline. Use <h1> once for the main page title, and descend sequentially without skipping levels.", qs: [
        { q: "What is this topic mainly about? (keyword: headings)", answers: ["headings", "levels", "tags & text: key topic 1", "tags & text"] },
        { q: "Which level does 'Tags & Text: Key Topic 1' belong to?", answers: ["tags & text", "tags"] },
        { q: "Type 'levels' to confirm the key concept from this topic.", answers: ["levels", "headings"] },
      ] },
      { title: "Tags & Text: Key Topic 2", body: "For inline emphasis, prefer semantic tags over purely visual ones. <strong> vs. <b>: <strong> indicates high importance (announced with emphasis by screen readers), whereas <b> is purely stylistic bolding. <em> vs. <i>: <em> adds stress emphasis to change sentence meaning; <i> marks technical terms, foreign words, or titles. Lists: Use <ul> for unordered bulleted items, <ol> for numbered sequences, and <dl> (with <dt> and <dd>) for key-value definitions. <article> <h2>Deployment Checklist</h2> <p>Ensure all <strong>environment variables</strong> are verified before release.</p> <ol> <li>Run automated unit tests.</li> <li>Build production bundle.</li> </ol> </article> Complete HTML5 Reference & Practice Guide Page 2 of 6 PRACTICE EXERCISE 2: TEXT & LISTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: strong)", answers: ["strong", "emphasis", "tags & text: key topic 2", "tags & text"] },
        { q: "Which level does 'Tags & Text: Key Topic 2' belong to?", answers: ["tags & text", "tags"] },
        { q: "Type 'emphasis' to confirm the key concept from this topic.", answers: ["emphasis", "strong"] },
      ] },
      { title: "Tags & Text: Key Topic 3", body: "When should you choose <ol> instead of <ul>? Write HTML markup for a definition list (<dl>) defining the terms HTML and CSS: Topic 3: Links, Images & File Paths Hyperlinks connect web pages using the anchor element <a> and its mandatory href attribute.", qs: [
        { q: "What is this topic mainly about? (keyword: html)", answers: ["html", "anchor", "tags & text: key topic 3", "tags & text"] },
        { q: "Which level does 'Tags & Text: Key Topic 3' belong to?", answers: ["tags & text", "tags"] },
        { q: "Type 'anchor' to confirm the key concept from this topic.", answers: ["anchor", "html"] },
      ] },
    ] },
    { title: "Links & Images", topics: [
      { title: "Links & Images: Key Topic 1", body: "Images are embedded with the void element <img>, requiring both src (image path) and alt (descriptive alternative text for screen readers and broken links). Tag & Attributes Behavior & Best Practice <a href=\"about.html\"> Relative path linking to a file in the same directory. <a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\"> Opens an external URL in a new tab safely without exposing window.opener. <a href=\"#section-2\"> Fragment identifier jumping to an element with id=\"section-2\" on the same page. <img src=\"images/logo.png\" alt=\"Company Logo\" width=\"180\"> Embeds an image from a subfolder with explicit width to prevent layout shift.", qs: [
        { q: "What is this topic mainly about? (keyword: href)", answers: ["href", "alt", "links & images: key topic 1", "links & images"] },
        { q: "Which level does 'Links & Images: Key Topic 1' belong to?", answers: ["links & images", "links"] },
        { q: "Type 'alt' to confirm the key concept from this topic.", answers: ["alt", "href"] },
      ] },
      { title: "Links & Images: Key Topic 2", body: "PRACTICE EXERCISE 3: NAVIGATION & MEDIA 1. Why is the alt attribute critical on every <img> tag even when the image loads properly?", qs: [
        { q: "What is this topic mainly about? (keyword: alt)", answers: ["alt", "attribute", "links & images: key topic 2", "links & images"] },
        { q: "Which level does 'Links & Images: Key Topic 2' belong to?", answers: ["links & images", "links"] },
        { q: "Type 'attribute' to confirm the key concept from this topic.", answers: ["attribute", "alt"] },
      ] },
      { title: "Links & Images: Key Topic 3", body: "Write an anchor tag that wraps an image (banner.jpg) and links to contact.html: Complete HTML5 Reference & Practice Guide Page 3 of 6 Topic 4: Structured Data Tables HTML tables organize tabular data into rows and columns. Never use tables for page layout.", qs: [
        { q: "What is this topic mainly about? (keyword: tables)", answers: ["tables", "data", "links & images: key topic 3", "links & images"] },
        { q: "Which level does 'Links & Images: Key Topic 3' belong to?", answers: ["links & images", "links"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "tables"] },
      ] },
    ] },
    { title: "Forms & Tables", topics: [
      { title: "Forms & Tables: Key Topic 1", body: "Always separate header rows from data rows using <thead> and <tbody>, and add scope=\"col\" or scope=\"row\" to <th> cells so assistive technologies map headers accurately. <table> <thead> <tr> <th scope=\"col\">Course</th> <th scope=\"col\">Duration</th> </tr> </thead> <tbody> <tr> <td>HTML5 Basics</td> <td>2 Weeks</td> </tr> </tbody> </table> PRACTICE EXERCISE 4: BUILDING A TABLE 1. Which attributes allow a table cell to merge horizontally across columns or vertically across rows?", qs: [
        { q: "What is this topic mainly about? (keyword: scope)", answers: ["scope", "table", "forms & tables: key topic 1", "forms & tables"] },
        { q: "Which level does 'Forms & Tables: Key Topic 1' belong to?", answers: ["forms & tables", "forms"] },
        { q: "Type 'table' to confirm the key concept from this topic.", answers: ["table", "scope"] },
      ] },
      { title: "Forms & Tables: Key Topic 2", body: "Write a complete HTML table with <thead> and <tbody> displaying two products with columns Item and Price: Complete HTML5 Reference & Practice Guide Page 4 of 6 Topic 5: HTML Forms & User Input The <form> element collects user input and submits it to a server via action (destination URL) and method (GET or POST). Every form control should be paired with a <label> whose for attribute matches the input's id. <form action=\"/register\" method=\"POST\"> <label for=\"user-email\">Email Address:</label> <input type=\"email\" id=\"user-email\" name=\"email\" required placeholder=\"you@example.com\"> <label for=\"role\">Role:</label> <select id=\"role\" name=\"role\"> <option value=\"student\">Student</option> <option value=\"developer\">Developer</option> </select> <button type=\"submit\">Create Account</button> </form> PRACTICE EXERCISE 5: INTERACTIVE FORM CONTROLS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: form)", answers: ["form", "label", "forms & tables: key topic 2", "forms & tables"] },
        { q: "Which level does 'Forms & Tables: Key Topic 2' belong to?", answers: ["forms & tables", "forms"] },
        { q: "Type 'label' to confirm the key concept from this topic.", answers: ["label", "form"] },
      ] },
      { title: "Forms & Tables: Key Topic 3", body: "What is the diﬀerence between the id attribute and the name attribute on an <input> element? Write a login form using method=\"POST\" containing a required username field, a password field, and a submit button: Topic 6: Semantic HTML5 Layout Elements Semantic elements clearly describe their meaning to both the browser and the developer, replacing generic <div> soup with meaningful landmarks.", qs: [
        { q: "What is this topic mainly about? (keyword: attribute)", answers: ["attribute", "elements", "forms & tables: key topic 3", "forms & tables"] },
        { q: "Which level does 'Forms & Tables: Key Topic 3' belong to?", answers: ["forms & tables", "forms"] },
        { q: "Type 'elements' to confirm the key concept from this topic.", answers: ["elements", "attribute"] },
      ] },
    ] },
    { title: "Mini Website", topics: [
      { title: "Mini Website: Key Topic 1", body: "Complete HTML5 Reference & Practice Guide Page 5 of 6 Semantic Tag Intended Structural Purpose <header> Introductory content or navigational aids for a page or section. <nav> Major navigation block containing primary site or page links. <main> The dominant, unique central content of the document (only one visible per page). <article> Self-contained, independently distributable composition (blog post, news card, forum comment). <section> Thematic grouping of content, typically introduced by a heading. <aside> Tangentially related content such as sidebars, pull quotes, or related links. <footer> Closing metadata such as copyright notices, author info, and secondary links. PRACTICE EXERCISE 6: SEMANTIC REFACTORING & CAPSTONE 1.", qs: [
        { q: "What is this topic mainly about? (keyword: content)", answers: ["content", "links", "mini website: key topic 1", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 1' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'links' to confirm the key concept from this topic.", answers: ["links", "content"] },
      ] },
      { title: "Mini Website: Key Topic 2", body: "Convert this non-semantic layout into clean semantic HTML5 tags: <div id=\"top\">, <div id=\"menu\">, <div id=\"content\">, and <div id=\"bottom\">. Write a semantic blog post structure using <article>, <header>, <h2>, <p>, and <footer>: Complete HTML5 Reference & Practice Guide Page 6 of 6", qs: [
        { q: "What is this topic mainly about? (keyword: div)", answers: ["div", "html5", "mini website: key topic 2", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 2' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'html5' to confirm the key concept from this topic.", answers: ["html5", "div"] },
      ] },
      { title: "Mini Website: Key Topic 3", body: "Convert this non-semantic layout into clean semantic HTML5 tags: <div id=\"top\">, <div id=\"menu\">, <div id=\"content\">, and <div id=\"bottom\">. Write a semantic blog post structure using <article>, <header>, <h2>, <p>, and <footer>: Complete HTML5 Reference & Practice Guide Page 6 of 6", qs: [
        { q: "What is this topic mainly about? (keyword: div)", answers: ["div", "html5", "mini website: key topic 3", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 3' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'html5' to confirm the key concept from this topic.", answers: ["html5", "div"] },
      ] },
    ] },
  ],
  "css": [
    { title: "CSS Intro", topics: [
      { title: "CSS Intro: Key Topic 1", body: "WEB STYLING & LAYOUT • WORKBOOK Complete CSS3 Reference & Practice Guide Core styling mechanics, selectors, box model, modern layout systems, and hands-on coding exercises after every module. Topic 1: CSS Syntax, Inclusion Methods & Cascade Cascading Style Sheets (CSS) controls the visual presentation of HTML elements. A CSS rule consists of a selector pointing to the target HTML element and a declaration block wrapped in curly braces containing property-value pairs. Styles can be applied in three ways: Inline (style=\"...\" attribute on an element), Internal (inside a <style> tag in the <head>), and External (linked via <link rel=\"stylesheet\" href=\"styles.css\">, which is the standard best practice). /* External stylesheet rule structure */ h1 { color: #1e1b4b; font-size: 2rem; margin-bottom: 16px; } Cascade Priority Rule Origin & Specificity Weight 1 (Highest) Inline styles directly on...", qs: [
        { q: "What is this topic mainly about? (keyword: selectors)", answers: ["selectors", "element", "css intro: key topic 1", "css intro"] },
        { q: "Which level does 'CSS Intro: Key Topic 1' belong to?", answers: ["css intro", "css"] },
        { q: "Type 'element' to confirm the key concept from this topic.", answers: ["element", "selectors"] },
      ] },
      { title: "CSS Intro: Key Topic 2", body: "If a paragraph has both class=\"intro\" (setting color: blue;) and id=\"lead\" (setting color: green;), which color will render and why? Write the HTML <link> tag used inside <head> to attach an external stylesheet named main.css: Complete CSS3 Reference & Practice Guide Page 1 of 10 Topic 2: Selectors, Combinators & Pseudo-Classes Selectors target specific elements in the DOM tree without cluttering HTML with excessive classes. Combinators define structural relationships between elements, while pseudo-classes style elements based on user interaction or structural position. Selector Pattern Target Description .btn, .link Grouping selector: applies identical rules to both .btn and .link. nav > ul Child combinator: selects only <ul> elements that are direct children of <nav>. article p Descendant combinator: selects all <p> elements nested anywhere inside <article>. a:hover / input:focus...", qs: [
        { q: "What is this topic mainly about? (keyword: elements)", answers: ["elements", "color", "css intro: key topic 2", "css intro"] },
        { q: "Which level does 'CSS Intro: Key Topic 2' belong to?", answers: ["css intro", "css"] },
        { q: "Type 'color' to confirm the key concept from this topic.", answers: ["color", "elements"] },
      ] },
      { title: "CSS Intro: Key Topic 3", body: "PRACTICE EXERCISE 2: TARGETING ELEMENTS 1. Explain the diﬀerence between div p and div > p. Write a CSS rule that changes the background color of any <button> with class .primary to #4338ca when hovered: Complete CSS3 Reference & Practice Guide Page 2 of 10 Topic 3: The CSS Box Model & Sizing Units Every HTML element is rendered as a rectangular box comprising four concentric layers from inside out: Content, Padding (inner spacing), Border, and Margin (outer spacing between elements). By default (box-sizing: content-box), adding padding or borders increases an element's total rendered width.", qs: [
        { q: "What is this topic mainly about? (keyword: box)", answers: ["box", "css", "css intro: key topic 3", "css intro"] },
        { q: "Which level does 'CSS Intro: Key Topic 3' belong to?", answers: ["css intro", "css"] },
        { q: "Type 'css' to confirm the key concept from this topic.", answers: ["css", "box"] },
      ] },
    ] },
    { title: "Colors & Fonts", topics: [
      { title: "Colors & Fonts: Key Topic 1", body: "Setting box-sizing: border-box; forces width and height to include padding and borders, making layouts predictable. *, *::before, *::after { box-sizing: border-box; } .card { width: 320px; padding: 16px 20px; /* top/bottom 16px, left/right 20px */ border: 1px solid #cbd5e1; margin: 0 auto 24px auto; /* centers block horizontally */ } Absolute Units: px (pixels) for crisp borders and fine details. Relative Units: rem (relative to root <html> font size), em (relative to parent font size), % (percentage of parent container), and vw / vh (viewport width/height). PRACTICE EXERCISE 3: BOX MODEL CALCULATIONS 1. An element has width: 200px, padding: 20px, and border: 5px solid black.", qs: [
        { q: "What is this topic mainly about? (keyword: width)", answers: ["width", "padding", "colors & fonts: key topic 1", "colors & fonts"] },
        { q: "Which level does 'Colors & Fonts: Key Topic 1' belong to?", answers: ["colors & fonts", "colors"] },
        { q: "Type 'padding' to confirm the key concept from this topic.", answers: ["padding", "width"] },
      ] },
      { title: "Colors & Fonts: Key Topic 2", body: "Calculate its total rendered width under content-box vs. border-box. Write a CSS rule for class .alert-box with border-box sizing, 15px padding on all sides, a 4px solid left border in #4f46e5, and 20px bottom margin: Complete CSS3 Reference & Practice Guide Page 3 of 10 Topic 4: Typography, Colors & Backgrounds Readable web typography relies on deliberate hierarchy, line height, and contrast. Always specify a fallback font stack ending in a generic family (sans-serif, serif, or monospace). body { font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 1rem; line-height: 1.6; color: #1e293b; background-color: #f8fafc; } Color Format Syntax Example & Use Case Hexadecimal #4f46e5 (Compact 6-digit RGB hex code for solid brand colors) RGBA rgba(79, 70, 229, 0.15) (RGB with alpha transparency from 0 to 1) HSL / HSLA hsl(243, 75%, 59%) (Hue, Saturation, Lightness — intuitive...", qs: [
        { q: "What is this topic mainly about? (keyword: color)", answers: ["color", "border-box", "colors & fonts: key topic 2", "colors & fonts"] },
        { q: "Which level does 'Colors & Fonts: Key Topic 2' belong to?", answers: ["colors & fonts", "colors"] },
        { q: "Type 'border-box' to confirm the key concept from this topic.", answers: ["border-box", "color"] },
      ] },
      { title: "Colors & Fonts: Key Topic 3", body: "Write a CSS rule for .subtitle that sets uppercase text, 0.08em letter spacing, bold font weight, and semi-transparent dark slate text using rgba(): Topic 5: Flexbox (1-Dimensional Layouts) Flexbox distributes space and aligns items along a single axis (either a horizontal row or a vertical column). Setting display: flex on a parent container turns its direct children into flex items. Complete CSS3 Reference & Practice Guide Page 4 of 10 .navbar { display: flex; flex-direction: row; justify-content: space-between; /* aligns along main axis */ align-items: center; /* aligns along cross axis */ gap: 16px; /* clean spacing between items */ } justify-content: Controls alignment along the main axis (flex-start, center, flex- end, space-between, space-around). align-items: Controls alignment along the perpendicular cross axis (stretch, center, flex-start, flex-end). flex-wrap: wrap: Allows...", qs: [
        { q: "What is this topic mainly about? (keyword: along)", answers: ["along", "axis", "colors & fonts: key topic 3", "colors & fonts"] },
        { q: "Which level does 'Colors & Fonts: Key Topic 3' belong to?", answers: ["colors & fonts", "colors"] },
        { q: "Type 'axis' to confirm the key concept from this topic.", answers: ["axis", "along"] },
      ] },
    ] },
    { title: "Box Model", topics: [
      { title: "Box Model: Key Topic 1", body: "When flex-direction is changed to column, which axis does justify-content control? Write CSS for a .center-stage container that centers a child element both horizontally and vertically inside a 100vh viewport: Topic 6: CSS Grid & Responsive Media Queries CSS Grid is a 2-dimensional layout system capable of handling rows and columns simultaneously. Combined with Media Queries (@media), layouts adapt seamlessly across mobile, tablet, and desktop screens. Complete CSS3 Reference & Practice Guide Page 5 of 10 .product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; } @media (max-width: 768px) { .product-grid { grid-template-columns: 1fr; /* single column on mobile */ } } Grid / Responsive Feature Functionality 1fr (Fractional Unit) Distributes available free space proportionally across grid tracks. repeat(auto-fit, minmax(240px, 1fr)) Creates fluid responsive columns...", qs: [
        { q: "What is this topic mainly about? (keyword: media)", answers: ["media", "grid", "box model: key topic 1", "box model"] },
        { q: "Which level does 'Box Model: Key Topic 1' belong to?", answers: ["box model", "box"] },
        { q: "Type 'grid' to confirm the key concept from this topic.", answers: ["grid", "media"] },
      ] },
      { title: "Box Model: Key Topic 2", body: "PRACTICE EXERCISE 6: RESPONSIVE GRID LAYOUT 1. What does the fr unit stand for, and how does grid-template-columns: 1fr 2fr; divide a 600px container (with zero gap)? Write CSS for a .gallery grid with 4 equal columns and a 16px gap that switches to 2 columns on screens 600px wide or smaller: Topic 7: CSS Positioning & Stacking Context (Z-Index) The position property controls how an element is placed in the document flow and how oﬀset properties (top, right, bottom, left) aﬀect its coordinates. Understanding positioning is essential for overlays, sticky headers, tooltips, and badges.", qs: [
        { q: "What is this topic mainly about? (keyword: how)", answers: ["how", "columns", "box model: key topic 2", "box model"] },
        { q: "Which level does 'Box Model: Key Topic 2' belong to?", answers: ["box model", "box"] },
        { q: "Type 'columns' to confirm the key concept from this topic.", answers: ["columns", "how"] },
      ] },
      { title: "Box Model: Key Topic 3", body: "Complete CSS3 Reference & Practice Guide Page 6 of 10 Position Value Layout & Reference Behavior static Default flow position; oﬀset properties (top, left, etc.) and z-index have no eﬀect. relative Remains in normal document flow, oﬀset relative to its original position; acts as an anchor for absolute children. absolute Removed from normal flow; positioned relative to the nearest positioned ancestor (or the initial containing block). fixed Removed from flow and pinned relative to the browser viewport; stays in place during scrolling. sticky Toggles between relative and fixed depending on scroll position once a threshold (e.g., top: 0) is reached. .badge-wrapper { position: relative; display: inline-block; } .notification-dot { position: absolute; top: -6px; right: -6px; z-index: 10; } PRACTICE EXERCISE 7: POSITIONING & LAYERING 1. Why does an element with position: absolute; top: 0;...", qs: [
        { q: "What is this topic mainly about? (keyword: position)", answers: ["position", "relative", "box model: key topic 3", "box model"] },
        { q: "Which level does 'Box Model: Key Topic 3' belong to?", answers: ["box model", "box"] },
        { q: "Type 'relative' to confirm the key concept from this topic.", answers: ["relative", "position"] },
      ] },
    ] },
    { title: "Flexbox & Grid", topics: [
      { title: "Flexbox & Grid: Key Topic 1", body: "Timing Functions: ease (natural acceleration/deceleration), linear (constant speed), ease-in-out, and custom cubic-bezier() curves. animation Shorthand: Combines name, duration, timing function, delay, iteration count (infinite), and direction (alternate). PRACTICE EXERCISE 8: MOTION & INTERACTIVITY 1. Why is animating transform: translateX(50px) better for browser performance than animating margin-left: 50px? Write a @keyframes rule named fadeIn that transitions opacity from 0 to 1, and apply it to .modal over 0.4s: Complete CSS3 Reference & Practice Guide Page 8 of 10 Topic 9: CSS Variables (Custom Properties) & Calc() CSS Custom Properties store reusable values (colors, spacing scales, font sizes) directly in CSS.", qs: [
        { q: "What is this topic mainly about? (keyword: css)", answers: ["css", "custom", "flexbox & grid: key topic 1", "flexbox & grid"] },
        { q: "Which level does 'Flexbox & Grid: Key Topic 1' belong to?", answers: ["flexbox & grid", "flexbox"] },
        { q: "Type 'custom' to confirm the key concept from this topic.", answers: ["custom", "css"] },
      ] },
      { title: "Flexbox & Grid: Key Topic 2", body: "Unlike preprocessor variables, CSS variables live in the DOM, cascade naturally, and can be updated dynamically for dark mode or responsive themes. :root { --brand-primary: #4338ca; --surface-bg: #ffffff; --text-main: #1e293b; --spacing-unit: 8px; } .panel { background-color: var(--surface-bg); color: var(--text-main); padding: calc(var(--spacing-unit) * 3); border-top: 3px solid var(--brand-primary); } The calc() function performs real-time mathematical calculations mixing diﬀerent units— such as width: calc(100% - 260px); for a fluid content area beside a fixed sidebar. PRACTICE EXERCISE 9: DESIGN TOKENS & DYNAMIC MATH 1. What is the purpose of declaring custom properties inside the :root pseudo-class, and how do you provide a fallback value inside var()? Define two custom properties (--accent and --gap-size) in :root and use them inside a .banner class with calc(): Complete CSS3...", qs: [
        { q: "What is this topic mainly about? (keyword: var)", answers: ["var", "calc", "flexbox & grid: key topic 2", "flexbox & grid"] },
        { q: "Which level does 'Flexbox & Grid: Key Topic 2' belong to?", answers: ["flexbox & grid", "flexbox"] },
        { q: "Type 'calc' to confirm the key concept from this topic.", answers: ["calc", "var"] },
      ] },
      { title: "Flexbox & Grid: Key Topic 3", body: "Specificity is calculated as a three-column tuple (IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo- elements). Avoid using !important except for utility overrides, as it breaks natural cascade debugging. Selector Example Specificity Score (ID, Class, Type) Explanation ul li a (0, 0, 3) Three element selectors only. .nav-list .item a:hover (0, 3, 1) Two classes + one pseudo-class + one element. #main-header .logo (1, 1, 0) One ID + one class (beats any number of classes alone). PRACTICE EXERCISE 10: CAPSTONE DEBUGGING & ARCHITECTURE 1.", qs: [
        { q: "What is this topic mainly about? (keyword: one)", answers: ["one", "classes", "flexbox & grid: key topic 3", "flexbox & grid"] },
        { q: "Which level does 'Flexbox & Grid: Key Topic 3' belong to?", answers: ["flexbox & grid", "flexbox"] },
        { q: "Type 'classes' to confirm the key concept from this topic.", answers: ["classes", "one"] },
      ] },
    ] },
    { title: "Mini Website", topics: [
      { title: "Mini Website: Key Topic 1", body: "Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10", qs: [
        { q: "What is this topic mainly about? (keyword: important)", answers: ["important", "selector", "mini website: key topic 1", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 1' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'selector' to confirm the key concept from this topic.", answers: ["selector", "important"] },
      ] },
      { title: "Mini Website: Key Topic 2", body: "Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10", qs: [
        { q: "What is this topic mainly about? (keyword: important)", answers: ["important", "selector", "mini website: key topic 2", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 2' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'selector' to confirm the key concept from this topic.", answers: ["selector", "important"] },
      ] },
      { title: "Mini Website: Key Topic 3", body: "Calculate the specificity tuple (ID, Class, Type) for the selector #sidebar ul.menu li.active > a. Refactor a messy rule using !important by increasing selector specificity cleanly without !important: Complete CSS3 Reference & Practice Guide Page 10 of 10", qs: [
        { q: "What is this topic mainly about? (keyword: important)", answers: ["important", "selector", "mini website: key topic 3", "mini website"] },
        { q: "Which level does 'Mini Website: Key Topic 3' belong to?", answers: ["mini website", "mini"] },
        { q: "Type 'selector' to confirm the key concept from this topic.", answers: ["selector", "important"] },
      ] },
    ] },
  ],
  "pyoneshot": [
    { title: "Python Basics", topics: [
      { title: "Python Basics: Key Topic 1", body: "CODELEVEL NOTES • PYTHON PROGRAMMING Complete Python Notes & Practice Guide Core Python syntax, built-in data structures, comprehensions, functions, OOP, file I/O, and exercises after every module. Topic 1: Python Syntax, Dynamic Typing & Core Types Python is a high-level, interpreted language emphasizing readability through significant indentation (4 spaces per block) rather than curly braces.", qs: [
        { q: "What is this topic mainly about? (keyword: python)", answers: ["python", "core", "python basics: key topic 1", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 1' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'core' to confirm the key concept from this topic.", answers: ["core", "python"] },
      ] },
      { title: "Python Basics: Key Topic 2", body: "Variables are dynamically typed references bound to strongly typed objects. course_title = \"Python Mastery\" module_count = 6 pass_rate = 94.5 is_published = True print(f\"{course_title}: {module_count} modules ({pass_rate}% pass rate)\") Built-in Type Properties & Mutability int / float / bool Immutable numeric and logical types; int supports arbitrary precision. str Immutable Unicode character sequence supporting slicing (s[0:4]) and f-strings. NoneType Singleton None representing the absence of a value (test using is None).", qs: [
        { q: "What is this topic mainly about? (keyword: pass)", answers: ["pass", "rate", "python basics: key topic 2", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 2' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'rate' to confirm the key concept from this topic.", answers: ["rate", "pass"] },
      ] },
      { title: "Python Basics: Key Topic 3", body: "PRACTICE EXERCISE 1: VARIABLES, SLICING & OPERATORS 1. What is the diﬀerence between the division operators / and // in Python 3?", qs: [
        { q: "What is this topic mainly about? (keyword: operators)", answers: ["operators", "division", "python basics: key topic 3", "python basics"] },
        { q: "Which level does 'Python Basics: Key Topic 3' belong to?", answers: ["python basics", "python"] },
        { q: "Type 'division' to confirm the key concept from this topic.", answers: ["division", "operators"] },
      ] },
    ] },
    { title: "Conditions & Loops", topics: [
      { title: "Conditions & Loops: Key Topic 1", body: "Given text = \"CodeLevel\", write an expression to extract \"Level\" using string slicing: CodeLevel Python Notes & Practice Guide Page 1 of 4 Topic 2: Lists, Tuples, Sets & Dictionaries Python's four foundational container structures cover sequential indexing, immutable records, unique membership, and fast key-value lookup. Collection Syntax Ordered / Mutable / Duplicates list [10, 20, 30] Ordered, mutable, allows duplicate items. tuple (10, 20) Ordered, immutable, allows duplicates; hashable if elements are immutable. set {10, 20, 30} Unordered, mutable, strictly unique elements; O(1) average lookup. dict {\"id\": 1, \"name\": \"Sara\"} Insertion-ordered key-value mapping; keys must be unique and hashable. # List and Dictionary Comprehensions nums = [1, 2, 3, 4, 5, 6] even_squares = [n ** 2 for n in nums if n % 2 == 0] square_map = {n: n ** 2 for n in nums} PRACTICE EXERCISE 2: DATA STRUCTURES...", qs: [
        { q: "What is this topic mainly about? (keyword: immutable)", answers: ["immutable", "mutable", "conditions & loops: key topic 1", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 1' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'mutable' to confirm the key concept from this topic.", answers: ["mutable", "immutable"] },
      ] },
      { title: "Conditions & Loops: Key Topic 2", body: "Why does user[\"age\"] raise a KeyError if \"age\" is missing, and which dictionary method safely returns a default value instead? Write a list comprehension that converts words = [\"html\", \"css\", \"python\"] to uppercase: Topic 3: Functions, *args, **kwargs & Decorators Functions are defined with def and support default arguments, keyword arguments, arbitrary positional tuples (*args), and arbitrary keyword dictionaries (**kwargs).", qs: [
        { q: "What is this topic mainly about? (keyword: age)", answers: ["age", "arbitrary", "conditions & loops: key topic 2", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 2' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'arbitrary' to confirm the key concept from this topic.", answers: ["arbitrary", "age"] },
      ] },
      { title: "Conditions & Loops: Key Topic 3", body: "Avoid using mutable objects like [] as default argument values. CodeLevel Python Notes & Practice Guide Page 2 of 4 def calculate_total(price, tax_rate=0.05, *discounts, **metadata): subtotal = price - sum(discounts) total = round(subtotal * (1 + tax_rate), 2) return {\"total\": total, \"meta\": metadata} PRACTICE EXERCISE 3: FUNCTIONS & ARGUMENTS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: total)", answers: ["total", "discounts", "conditions & loops: key topic 3", "conditions & loops"] },
        { q: "Which level does 'Conditions & Loops: Key Topic 3' belong to?", answers: ["conditions & loops", "conditions"] },
        { q: "Type 'discounts' to confirm the key concept from this topic.", answers: ["discounts", "total"] },
      ] },
    ] },
    { title: "Functions", topics: [
      { title: "Functions: Key Topic 1", body: "Why is def add_item(item, items=[]): considered a classic Python bug? Write a function summarize(*scores) that returns the minimum, maximum, and average of passed numbers: Topic 4: Classes, OOP & Context Managers (with) Python classes encapsulate state and behavior using __init__ as the initializer and explicit self as the first parameter of instance methods.", qs: [
        { q: "What is this topic mainly about? (keyword: classes)", answers: ["classes", "item", "functions: key topic 1", "functions"] },
        { q: "Which level does 'Functions: Key Topic 1' belong to?", answers: ["functions"] },
        { q: "Type 'item' to confirm the key concept from this topic.", answers: ["item", "classes"] },
      ] },
      { title: "Functions: Key Topic 2", body: "Context managers (with) guarantee resource cleanup such as closing files automatically. class Student: def __init__(self, name, grade): self.name = name self.grade = grade def is_passing(self): return self.grade >= 60 with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as f: f.write(\"Python practice completed.\\n\") PRACTICE EXERCISE 4: CLASSES & FILE HANDLING 1. What is the purpose of self inside a Python class method?", qs: [
        { q: "What is this topic mainly about? (keyword: self)", answers: ["self", "class", "functions: key topic 2", "functions"] },
        { q: "Which level does 'Functions: Key Topic 2' belong to?", answers: ["functions"] },
        { q: "Type 'class' to confirm the key concept from this topic.", answers: ["class", "self"] },
      ] },
      { title: "Functions: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "functions: key topic 3", "functions"] },
        { q: "Which level does 'Functions: Key Topic 3' belong to?", answers: ["functions"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
    { title: "Files & Data", topics: [
      { title: "Files & Data: Key Topic 1", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 1", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 1' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Files & Data: Key Topic 2", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 2", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 2' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Files & Data: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "files & data: key topic 3", "files & data"] },
        { q: "Which level does 'Files & Data: Key Topic 3' belong to?", answers: ["files & data", "files"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "CodeLevel Python Notes & Practice Guide Page 3 of 4 2. Create a class Rectangle with width and height attributes and an area() method: CodeLevel Python Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: guide)", answers: ["guide", "practice", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "guide"] },
      ] },
    ] },
  ],
  "sql": [
    { title: "SQL Intro", topics: [
      { title: "SQL Intro: Key Topic 1", body: "CODELEVEL NOTES • RELATIONAL DATABASES & SQL Complete SQL Notes & Practice Guide Querying & filtering, aggregations, relational joins, schema design, indexes, and SQL exercises after every module. Topic 1: Querying, Filtering & Sorting (SELECT) Structured Query Language (SQL) retrieves and manipulates data stored in relational tables.", qs: [
        { q: "What is this topic mainly about? (keyword: sql)", answers: ["sql", "relational", "sql intro: key topic 1", "sql intro"] },
        { q: "Which level does 'SQL Intro: Key Topic 1' belong to?", answers: ["sql intro", "sql"] },
        { q: "Type 'relational' to confirm the key concept from this topic.", answers: ["relational", "sql"] },
      ] },
      { title: "SQL Intro: Key Topic 2", body: "Although SELECT appears first when writing a query, the database engine logically evaluates clauses in the order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. SELECT id, full_name, department, salary FROM employees WHERE department = 'Engineering' AND salary >= 75000 ORDER BY salary DESC LIMIT 10; NULL Handling: Never compare with = NULL; always use IS NULL or IS NOT NULL.", qs: [
        { q: "What is this topic mainly about? (keyword: null)", answers: ["null", "order", "sql intro: key topic 2", "sql intro"] },
        { q: "Which level does 'SQL Intro: Key Topic 2' belong to?", answers: ["sql intro", "sql"] },
        { q: "Type 'order' to confirm the key concept from this topic.", answers: ["order", "null"] },
      ] },
      { title: "SQL Intro: Key Topic 3", body: "Pattern Matching: LIKE 'A%' matches strings starting with A; IN ('HR', 'Sales') checks set membership cleanly. PRACTICE EXERCISE 1: FILTERING & ORDERING 1.", qs: [
        { q: "What is this topic mainly about? (keyword: checks)", answers: ["checks", "cleanly", "sql intro: key topic 3", "sql intro"] },
        { q: "Which level does 'SQL Intro: Key Topic 3' belong to?", answers: ["sql intro", "sql"] },
        { q: "Type 'cleanly' to confirm the key concept from this topic.", answers: ["cleanly", "checks"] },
      ] },
    ] },
    { title: "SELECT & Filters", topics: [
      { title: "SELECT & Filters: Key Topic 1", body: "Why does WHERE bonus = NULL return zero rows even when rows have missing bonus values? Write a query to select title and price from books where price is between 15 and 40, sorted cheapest first: CodeLevel SQL Notes & Practice Guide Page 1 of 4 Topic 2: Aggregate Functions, GROUP BY & HAVING Aggregate functions (COUNT, SUM, AVG, MIN, MAX) collapse multiple rows into summary metrics.", qs: [
        { q: "What is this topic mainly about? (keyword: rows)", answers: ["rows", "aggregate", "select & filters: key topic 1", "select & filters"] },
        { q: "Which level does 'SELECT & Filters: Key Topic 1' belong to?", answers: ["select & filters", "select"] },
        { q: "Type 'aggregate' to confirm the key concept from this topic.", answers: ["aggregate", "rows"] },
      ] },
      { title: "SELECT & Filters: Key Topic 2", body: "Use WHERE to filter individual rows before grouping, and HAVING to filter aggregated groups after grouping. SELECT department, COUNT(*) AS headcount, ROUND(AVG(salary), 2) AS avg_salary FROM employees WHERE is_active = TRUE GROUP BY department HAVING COUNT(*) >= 5 ORDER BY avg_salary DESC; PRACTICE EXERCISE 2: GROUPING & AGGREGATION 1.", qs: [
        { q: "What is this topic mainly about? (keyword: avg)", answers: ["avg", "grouping", "select & filters: key topic 2", "select & filters"] },
        { q: "Which level does 'SELECT & Filters: Key Topic 2' belong to?", answers: ["select & filters", "select"] },
        { q: "Type 'grouping' to confirm the key concept from this topic.", answers: ["grouping", "avg"] },
      ] },
      { title: "SELECT & Filters: Key Topic 3", body: "Explain the diﬀerence between COUNT(*) and COUNT(email) when some rows have NULL emails. Write a query on orders(customer_id, total_amount) showing each customer's total spend for customers who spent over 500: Topic 3: Relational Joins (INNER, LEFT, RIGHT, FULL) Joins combine rows from two or more tables based on related keys (typically a Primary Key matched to a Foreign Key).", qs: [
        { q: "What is this topic mainly about? (keyword: count)", answers: ["count", "customer", "select & filters: key topic 3", "select & filters"] },
        { q: "Which level does 'SELECT & Filters: Key Topic 3' belong to?", answers: ["select & filters", "select"] },
        { q: "Type 'customer' to confirm the key concept from this topic.", answers: ["customer", "count"] },
      ] },
    ] },
    { title: "Joins", topics: [
      { title: "Joins: Key Topic 1", body: "Join Type Returned Rows INNER JOIN Only rows where matching key values exist in both tables. LEFT JOIN All rows from the left table, plus matched rows from the right table (NULL if unmatched).", qs: [
        { q: "What is this topic mainly about? (keyword: rows)", answers: ["rows", "join", "joins: key topic 1", "joins"] },
        { q: "Which level does 'Joins: Key Topic 1' belong to?", answers: ["joins"] },
        { q: "Type 'join' to confirm the key concept from this topic.", answers: ["join", "rows"] },
      ] },
      { title: "Joins: Key Topic 2", body: "CodeLevel SQL Notes & Practice Guide Page 2 of 4 Join Type Returned Rows RIGHT JOIN All rows from the right table, plus matched rows from the left table. FULL OUTER JOIN All rows from both tables, filling NULL where either side has no match.", qs: [
        { q: "What is this topic mainly about? (keyword: rows)", answers: ["rows", "join", "joins: key topic 2", "joins"] },
        { q: "Which level does 'Joins: Key Topic 2' belong to?", answers: ["joins"] },
        { q: "Type 'join' to confirm the key concept from this topic.", answers: ["join", "rows"] },
      ] },
      { title: "Joins: Key Topic 3", body: "SELECT c.name AS customer_name, o.id AS order_id, o.total_amount FROM customers c LEFT JOIN orders o ON c.id = o.customer_id; PRACTICE EXERCISE 3: WRITING JOINS 1. How can you use a LEFT JOIN to find all customers who have never placed an order?", qs: [
        { q: "What is this topic mainly about? (keyword: customers)", answers: ["customers", "join", "joins: key topic 3", "joins"] },
        { q: "Which level does 'Joins: Key Topic 3' belong to?", answers: ["joins"] },
        { q: "Type 'join' to confirm the key concept from this topic.", answers: ["join", "customers"] },
      ] },
    ] },
    { title: "Group & Aggregate", topics: [
      { title: "Group & Aggregate: Key Topic 1", body: "Write an INNER JOIN between students(id, name) and enrollments(student_id, course_name): Topic 4: DDL, Constraints, Transactions & Indexes Data Definition Language (DDL) defines table schemas and integrity rules (PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK). Indexes speed up read lookups on frequently queried columns at the cost of extra storage and slightly slower writes.", qs: [
        { q: "What is this topic mainly about? (keyword: ddl)", answers: ["ddl", "indexes", "group & aggregate: key topic 1", "group & aggregate"] },
        { q: "Which level does 'Group & Aggregate: Key Topic 1' belong to?", answers: ["group & aggregate", "group"] },
        { q: "Type 'indexes' to confirm the key concept from this topic.", answers: ["indexes", "ddl"] },
      ] },
      { title: "Group & Aggregate: Key Topic 2", body: "CREATE TABLE users ( id SERIAL PRIMARY KEY, email VARCHAR(255) NOT NULL UNIQUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ); CREATE INDEX idx_users_email ON users(email); CodeLevel SQL Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: SCHEMA DESIGN & SAFETY 1. Why should you always include a WHERE clause (and test with SELECT first) before running UPDATE or DELETE?", qs: [
        { q: "What is this topic mainly about? (keyword: email)", answers: ["email", "users", "group & aggregate: key topic 2", "group & aggregate"] },
        { q: "Which level does 'Group & Aggregate: Key Topic 2' belong to?", answers: ["group & aggregate", "group"] },
        { q: "Type 'users' to confirm the key concept from this topic.", answers: ["users", "email"] },
      ] },
      { title: "Group & Aggregate: Key Topic 3", body: "Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: auto-incrementing)", answers: ["auto-incrementing", "constrained", "group & aggregate: key topic 3", "group & aggregate"] },
        { q: "Which level does 'Group & Aggregate: Key Topic 3' belong to?", answers: ["group & aggregate", "group"] },
        { q: "Type 'constrained' to confirm the key concept from this topic.", answers: ["constrained", "auto-incrementing"] },
      ] },
    ] },
    { title: "Practice Queries", topics: [
      { title: "Practice Queries: Key Topic 1", body: "Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: auto-incrementing)", answers: ["auto-incrementing", "constrained", "practice queries: key topic 1", "practice queries"] },
        { q: "Which level does 'Practice Queries: Key Topic 1' belong to?", answers: ["practice queries", "practice"] },
        { q: "Type 'constrained' to confirm the key concept from this topic.", answers: ["constrained", "auto-incrementing"] },
      ] },
      { title: "Practice Queries: Key Topic 2", body: "Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: auto-incrementing)", answers: ["auto-incrementing", "constrained", "practice queries: key topic 2", "practice queries"] },
        { q: "Which level does 'Practice Queries: Key Topic 2' belong to?", answers: ["practice queries", "practice"] },
        { q: "Type 'constrained' to confirm the key concept from this topic.", answers: ["constrained", "auto-incrementing"] },
      ] },
      { title: "Practice Queries: Key Topic 3", body: "Write a CREATE TABLE products statement with an auto-incrementing primary key, non-null name, and price constrained to >= 0: CodeLevel SQL Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: auto-incrementing)", answers: ["auto-incrementing", "constrained", "practice queries: key topic 3", "practice queries"] },
        { q: "Which level does 'Practice Queries: Key Topic 3' belong to?", answers: ["practice queries", "practice"] },
        { q: "Type 'constrained' to confirm the key concept from this topic.", answers: ["constrained", "auto-incrementing"] },
      ] },
    ] },
  ],
  "javavideo": [
    { title: "Java Basics", topics: [
      { title: "Java Basics: Key Topic 1", body: "CODELEVEL NOTES • CORE JAVA Complete Java Notes & Practice Guide Detailed core Java concepts, OOP architecture, collections, exception handling, and practice exercises after every topic. Topic 1: Java Execution Model, Types & Variables Java is a strongly typed, class-based, object-oriented programming language designed for portability across platforms (\"Write Once, Run Anywhere\").", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "core", "java basics: key topic 1", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 1' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'core' to confirm the key concept from this topic.", answers: ["core", "java"] },
      ] },
      { title: "Java Basics: Key Topic 2", body: "Java source files (.java) compile into platform-neutral bytecode (.class), which runs on the Java Virtual Machine (JVM). Java separates data types into primitive types (stored directly by value) and reference types (classes, interfaces, arrays, and strings pointing to heap objects). public class Main { public static void main(String[] args) { int age = 22; double price = 19.99; boolean isActive = true; String language = \"Java\"; System.out.println(language + \" v\" + age + \" - $\" + price + \" (\" + isActive + \")\"); } } Type / Concept Details & Memory Behavior int / long 32-bit and 64-bit signed integers; use L suﬃx for long literals. double / float 64-bit and 32-bit IEEE 754 floating-point numbers; double is default for decimals. boolean Holds strictly true or false (not interchangeable with integers).", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "bit", "java basics: key topic 2", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 2' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'bit' to confirm the key concept from this topic.", answers: ["bit", "java"] },
      ] },
      { title: "Java Basics: Key Topic 3", body: "String Immutable reference object representing a sequence of UTF-16 characters. PRACTICE EXERCISE 1: JVM, VARIABLES & TYPES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: characters)", answers: ["characters", "exercise", "java basics: key topic 3", "java basics"] },
        { q: "Which level does 'Java Basics: Key Topic 3' belong to?", answers: ["java basics", "java"] },
        { q: "Type 'exercise' to confirm the key concept from this topic.", answers: ["exercise", "characters"] },
      ] },
    ] },
    { title: "Control Flow", topics: [
      { title: "Control Flow: Key Topic 1", body: "What is the diﬀerence between Java bytecode and native machine code? Declare a final constant named MAX_USERS set to 100 and print it inside a main method: CodeLevel Java Notes & Practice Guide Page 1 of 5 Topic 2: Control Flow, Loops & Arrays Conditional statements (if-else, switch) direct execution paths based on boolean expressions or values, while loops (for, enhanced for-each, while, do-while) repeat blocks of code.", qs: [
        { q: "What is this topic mainly about? (keyword: code)", answers: ["code", "java", "control flow: key topic 1", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 1' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'java' to confirm the key concept from this topic.", answers: ["java", "code"] },
      ] },
      { title: "Control Flow: Key Topic 2", body: "Arrays in Java have a fixed length once created and store elements of a single type in contiguous or indexed structures. int[] scores = {85, 92, 78, 95}; int total = 0; for (int score : scores) { total += score; } double average = (double) total / scores.length; Enhanced for-each: Clean iteration over arrays and collections when index mutation is not needed. Integer Division Trap: Dividing int by int truncates decimals; cast one operand to double first. break & continue: Exit a loop immediately or skip to the next iteration.", qs: [
        { q: "What is this topic mainly about? (keyword: int)", answers: ["int", "double", "control flow: key topic 2", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 2' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'double' to confirm the key concept from this topic.", answers: ["double", "int"] },
      ] },
      { title: "Control Flow: Key Topic 3", body: "PRACTICE EXERCISE 2: LOOPS & ARRAYS 1. What happens if you access arr[arr.length] on a Java array of size 5?", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "arr", "control flow: key topic 3", "control flow"] },
        { q: "Which level does 'Control Flow: Key Topic 3' belong to?", answers: ["control flow", "control"] },
        { q: "Type 'arr' to confirm the key concept from this topic.", answers: ["arr", "access"] },
      ] },
    ] },
    { title: "OOP", topics: [
      { title: "OOP: Key Topic 1", body: "Write a loop that prints only even numbers from an integer array int[] nums = {3, 8, 12, 5, 10};: CodeLevel Java Notes & Practice Guide Page 2 of 5 Topic 3: Object-Oriented Programming (OOP) Java enforces object-oriented design through four core pillars: Encapsulation (bundling data and methods while hiding internal state with private fields and public getters/setters), Inheritance (extends), Polymorphism (method overriding and overloading), and Abstraction (abstract classes and interface contracts). public class BankAccount { private final String owner; private double balance; public BankAccount(String owner, double initialBalance) { this.owner = owner; this.balance = Math.max(0, initialBalance); } public void deposit(double amount) { if (amount > 0) { balance += amount; } } public double getBalance() { return balance; } } PRACTICE EXERCISE 3: ENCAPSULATION & INHERITANCE 1. State the...", qs: [
        { q: "What is this topic mainly about? (keyword: public)", answers: ["public", "double", "oop: key topic 1", "oop"] },
        { q: "Which level does 'OOP: Key Topic 1' belong to?", answers: ["oop"] },
        { q: "Type 'double' to confirm the key concept from this topic.", answers: ["double", "public"] },
      ] },
      { title: "OOP: Key Topic 2", body: "Create a subclass SavingsAccount extending BankAccount with an interestRate field: CodeLevel Java Notes & Practice Guide Page 3 of 5 Topic 4: Interfaces, Generics & Collections Framework Interfaces define behavioral contracts that classes implement with implements. Generics (<T>) provide compile-time type safety without casting, and the Collections Framework oﬀers dynamic data structures.", qs: [
        { q: "What is this topic mainly about? (keyword: collections)", answers: ["collections", "framework", "oop: key topic 2", "oop"] },
        { q: "Which level does 'OOP: Key Topic 2' belong to?", answers: ["oop"] },
        { q: "Type 'framework' to confirm the key concept from this topic.", answers: ["framework", "collections"] },
      ] },
      { title: "OOP: Key Topic 3", body: "Collection Type Characteristics & Common Use ArrayList<E> Resizable array preserving insertion order; fast random index access. HashSet<E> Stores unique elements (no duplicates) with fast average lookup via hashing.", qs: [
        { q: "What is this topic mainly about? (keyword: fast)", answers: ["fast", "access", "oop: key topic 3", "oop"] },
        { q: "Which level does 'OOP: Key Topic 3' belong to?", answers: ["oop"] },
        { q: "Type 'access' to confirm the key concept from this topic.", answers: ["access", "fast"] },
      ] },
    ] },
    { title: "Collections", topics: [
      { title: "Collections: Key Topic 1", body: "HashMap<K, V> Stores key-value pairs; each key maps to at most one value. List<String> tasks = new ArrayList<>(); tasks.add(\"Write unit tests\"); tasks.add(\"Review pull request\"); Map<String, Integer> inventory = new HashMap<>(); inventory.put(\"Keyboard\", 45); PRACTICE EXERCISE 4: GENERICS & COLLECTIONS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: hashmap)", answers: ["hashmap", "new", "collections: key topic 1", "collections"] },
        { q: "Which level does 'Collections: Key Topic 1' belong to?", answers: ["collections"] },
        { q: "Type 'new' to confirm the key concept from this topic.", answers: ["new", "hashmap"] },
      ] },
      { title: "Collections: Key Topic 2", body: "Why should you avoid raw types like List list = new ArrayList(); in modern Java? Initialize a Map<String, Double> of course grades, add two entries, and retrieve one value: CodeLevel Java Notes & Practice Guide Page 4 of 5 Topic 5: Exception Handling & Clean Resource Management Exceptions represent runtime anomalies that disrupt normal program flow.", qs: [
        { q: "What is this topic mainly about? (keyword: java)", answers: ["java", "list", "collections: key topic 2", "collections"] },
        { q: "Which level does 'Collections: Key Topic 2' belong to?", answers: ["collections"] },
        { q: "Type 'list' to confirm the key concept from this topic.", answers: ["list", "java"] },
      ] },
      { title: "Collections: Key Topic 3", body: "Checked exceptions (such as IOException) must be declared or caught, whereas unchecked exceptions (subclasses of RuntimeException, like NullPointerException) indicate programming errors. try (BufferedReader reader = Files.newBufferedReader(Path.of(\"data.txt\"))) { String line = reader.readLine(); System.out.println(line); } catch (IOException ex) { System.err.println(\"File read failed: \" + ex.getMessage()); } PRACTICE EXERCISE 5: TRY-CATCH & TRY-WITH-RESOURCES 1. How does try-with-resources automatically manage closable objects even when an exception occurs?", qs: [
        { q: "What is this topic mainly about? (keyword: exceptions)", answers: ["exceptions", "ioexception", "collections: key topic 3", "collections"] },
        { q: "Which level does 'Collections: Key Topic 3' belong to?", answers: ["collections"] },
        { q: "Type 'ioexception' to confirm the key concept from this topic.", answers: ["ioexception", "exceptions"] },
      ] },
    ] },
    { title: "Practice", topics: [
      { title: "Practice: Key Topic 1", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "practice: key topic 1", "practice"] },
        { q: "Which level does 'Practice: Key Topic 1' belong to?", answers: ["practice"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
      { title: "Practice: Key Topic 2", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "practice: key topic 2", "practice"] },
        { q: "Which level does 'Practice: Key Topic 2' belong to?", answers: ["practice"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
      { title: "Practice: Key Topic 3", body: "Write a try-catch block that parses a string to an integer and catches NumberFormatException: CodeLevel Java Notes & Practice Guide Page 5 of 5", qs: [
        { q: "What is this topic mainly about? (keyword: block)", answers: ["block", "catches", "practice: key topic 3", "practice"] },
        { q: "Which level does 'Practice: Key Topic 3' belong to?", answers: ["practice"] },
        { q: "Type 'catches' to confirm the key concept from this topic.", answers: ["catches", "block"] },
      ] },
    ] },
  ],
  "jsquick": [
    { title: "JS Basics", topics: [
      { title: "JS Basics: Key Topic 1", body: "CODELEVEL NOTES • MODERN JAVASCRIPT (ES6+) Complete JavaScript Notes & Practice Guide Variables, scopes, closures, array methods, asynchronous promises/async-await, and exercises after every topic. Topic 1: Variables, Types, Equality & Scope Modern JavaScript uses const (block-scoped, non-reassignable binding) by default and let (block-scoped, reassignable) when values must change.", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "block-scoped", "js basics: key topic 1", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 1' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'block-scoped' to confirm the key concept from this topic.", answers: ["block-scoped", "javascript"] },
      ] },
      { title: "JS Basics: Key Topic 2", body: "Avoid var due to function scoping and hoisting quirks. Always prefer strict equality (=== and !==) over loose equality (==) to prevent unexpected type coercion. const appName = \"CodeLevel\"; let activeUsers = 120; activeUsers += 15; console.log(5 === \"5\"); // false (strict check) console.log(typeof null); // \"object\" (historical JS quirk) Primitive / Special Type Key Characteristics number / bigint 64-bit IEEE 754 numbers; bigint handles arbitrary-size integers with an n suﬃx. string / boolean / symbol Text (template literals use backticks with ${expr}), logical booleans, and unique keys. undefined vs. null undefined means uninitialized/missing; null is an explicit empty value.", qs: [
        { q: "What is this topic mainly about? (keyword: null)", answers: ["null", "activeusers", "js basics: key topic 2", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 2' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'activeusers' to confirm the key concept from this topic.", answers: ["activeusers", "null"] },
      ] },
      { title: "JS Basics: Key Topic 3", body: "PRACTICE EXERCISE 1: VARIABLES & STRICT EQUALITY 1. Why does mutating a property on an object declared with const user = { name: \"Ali\" }; succeed without throwing an error?", qs: [
        { q: "What is this topic mainly about? (keyword: ali)", answers: ["ali", "const", "js basics: key topic 3", "js basics"] },
        { q: "Which level does 'JS Basics: Key Topic 3' belong to?", answers: ["js basics", "js"] },
        { q: "Type 'const' to confirm the key concept from this topic.", answers: ["const", "ali"] },
      ] },
    ] },
    { title: "Functions & Arrays", topics: [
      { title: "Functions & Arrays: Key Topic 1", body: "Write a template literal expression that prints \"Score: 88%\" using variables const label = \"Score\"; and const pct = 88;: CodeLevel JavaScript Notes & Practice Guide Page 1 of 4 Topic 2: Functions, Closures & Array Methods Functions are first-class citizens in JavaScript. A closure occurs when a function remembers variables from its lexical scope even after the outer function has finished executing. const prices = [100, 250, 400]; const discounted = prices.map((price) => price * 0.9); const expensive = prices.filter((price) => price >= 200); const total = prices.reduce((sum, price) => sum + price, 0); function createCounter() { let count = 0; return () => ++count; } map(): Transforms every element into a new array of equal length. filter(): Returns a new array containing only elements that pass a predicate test. reduce(): Accumulates array elements into a single value (number, object, or...", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "price", "functions & arrays: key topic 1", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 1' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'price' to confirm the key concept from this topic.", answers: ["price", "const"] },
      ] },
      { title: "Functions & Arrays: Key Topic 2", body: "PRACTICE EXERCISE 2: HIGHER-ORDER ARRAY METHODS 1. What is the main diﬀerence between map() and forEach()?", qs: [
        { q: "What is this topic mainly about? (keyword: array)", answers: ["array", "erence", "functions & arrays: key topic 2", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 2' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'erence' to confirm the key concept from this topic.", answers: ["erence", "array"] },
      ] },
      { title: "Functions & Arrays: Key Topic 3", body: "Given const scores = [40, 75, 90, 55];, write a one-line expression using filter() and map() to get passing scores doubled: CodeLevel JavaScript Notes & Practice Guide Page 2 of 4 Topic 3: Objects, Destructuring & Spread/Rest Objects group key-value pairs and methods. Destructuring extracts properties or array items cleanly, while the spread (...) and rest operators clone, merge, or gather arguments. const profile = { username: \"dev_k\", role: \"mentor\", level: 4 }; const { username, role } = profile; const updatedProfile = { ...profile, level: 5 }; function sumAll(...numbers) { return numbers.reduce((acc, n) => acc + n, 0); } PRACTICE EXERCISE 3: DESTRUCTURING & SPREAD 1.", qs: [
        { q: "What is this topic mainly about? (keyword: const)", answers: ["const", "destructuring", "functions & arrays: key topic 3", "functions & arrays"] },
        { q: "Which level does 'Functions & Arrays: Key Topic 3' belong to?", answers: ["functions & arrays", "functions"] },
        { q: "Type 'destructuring' to confirm the key concept from this topic.", answers: ["destructuring", "const"] },
      ] },
    ] },
    { title: "DOM", topics: [
      { title: "DOM: Key Topic 1", body: "Why does shallow-copying with { ...obj } still share nested object references? Destructure first and second from const colors = [\"red\", \"green\", \"blue\"];: Topic 4: Asynchronous JavaScript, Promises & Async/Await JavaScript executes code on a single thread coordinated by the Event Loop, microtask queue, and macrotask queue.", qs: [
        { q: "What is this topic mainly about? (keyword: javascript)", answers: ["javascript", "queue", "dom: key topic 1", "dom"] },
        { q: "Which level does 'DOM: Key Topic 1' belong to?", answers: ["dom"] },
        { q: "Type 'queue' to confirm the key concept from this topic.", answers: ["queue", "javascript"] },
      ] },
      { title: "DOM: Key Topic 2", body: "Promises represent eventual completion or failure of asynchronous operations, and async/await provides clean sequential syntax. async function loadConfig(url) { try { const response = await fetch(url); if (!response.ok) { throw new Error(`HTTP ${response.status}`); } return await response.json(); } catch (error) { console.error(\"Failed to load config:\", error.message); return null; } } CodeLevel JavaScript Notes & Practice Guide Page 3 of 4 PRACTICE EXERCISE 4: PROMISES & ASYNC/AWAIT 1. What are the three possible states of a JavaScript Promise?", qs: [
        { q: "What is this topic mainly about? (keyword: await)", answers: ["await", "async", "dom: key topic 2", "dom"] },
        { q: "Which level does 'DOM: Key Topic 2' belong to?", answers: ["dom"] },
        { q: "Type 'async' to confirm the key concept from this topic.", answers: ["async", "await"] },
      ] },
      { title: "DOM: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "dom: key topic 3", "dom"] },
        { q: "Which level does 'DOM: Key Topic 3' belong to?", answers: ["dom"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
    { title: "Async & APIs", topics: [
      { title: "Async & APIs: Key Topic 1", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 1", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 1' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Async & APIs: Key Topic 2", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 2", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 2' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Async & APIs: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "async & apis: key topic 3", "async & apis"] },
        { q: "Which level does 'Async & APIs: Key Topic 3' belong to?", answers: ["async & apis", "async"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
    { title: "Mini Projects", topics: [
      { title: "Mini Projects: Key Topic 1", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 1", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 1' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Mini Projects: Key Topic 2", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 2", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 2' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
      { title: "Mini Projects: Key Topic 3", body: "Write an async function waitAndGreet(name) that awaits a resolved promise and returns a greeting string: CodeLevel JavaScript Notes & Practice Guide Page 4 of 4", qs: [
        { q: "What is this topic mainly about? (keyword: async)", answers: ["async", "awaits", "mini projects: key topic 3", "mini projects"] },
        { q: "Which level does 'Mini Projects: Key Topic 3' belong to?", answers: ["mini projects", "mini"] },
        { q: "Type 'awaits' to confirm the key concept from this topic.", answers: ["awaits", "async"] },
      ] },
    ] },
  ],
  "datascience": [
    { title: "Python for Data", topics: [
      { title: "Python for Data: Key Topic 1", body: "CODELEVEL NOTES • DATA SCIENCE & ANALYTICS Complete Data Science Notes & Practice Guide Data wrangling with NumPy & Pandas, exploratory analysis, statistical distributions, model evaluation metrics, and exercises. Topic 1: Data Wrangling with NumPy & Pandas Data Science transforms raw, noisy datasets into actionable insights and predictive models.", qs: [
        { q: "What is this topic mainly about? (keyword: data)", answers: ["data", "science", "python for data: key topic 1", "python for data"] },
        { q: "Which level does 'Python for Data: Key Topic 1' belong to?", answers: ["python for data", "python"] },
        { q: "Type 'science' to confirm the key concept from this topic.", answers: ["science", "data"] },
      ] },
      { title: "Python for Data: Key Topic 2", body: "NumPy provides vectorized n-dimensional arrays, while Pandas oﬀers labeled DataFrame tables for filtering, missing-value imputation, and grouped aggregations. import pandas as pd df = pd.read_csv(\"sales.csv\") df[\"revenue\"] = df[\"revenue\"].fillna(df[\"revenue\"].median()) summary = df.groupby(\"region\", as_index=False)[\"revenue\"].agg([\"count\", \"mean\"]) PRACTICE EXERCISE 1: DATA CLEANING & GROUPING 1. When is filling missing numeric values with the median preferable to filling with the mean?", qs: [
        { q: "What is this topic mainly about? (keyword: revenue)", answers: ["revenue", "filling", "python for data: key topic 2", "python for data"] },
        { q: "Which level does 'Python for Data: Key Topic 2' belong to?", answers: ["python for data", "python"] },
        { q: "Type 'filling' to confirm the key concept from this topic.", answers: ["filling", "revenue"] },
      ] },
      { title: "Python for Data: Key Topic 3", body: "Write Pandas code to filter rows where age >= 18 and compute the average spend per plan_type: Topic 2: Exploratory Data Analysis (EDA) & Distributions EDA uncovers skewness, outliers, and feature correlations before modeling. Center is measured by mean and median; spread is measured by standard deviation (σ) and Interquartile Range (IQR = Q3 − Q1).", qs: [
        { q: "What is this topic mainly about? (keyword: eda)", answers: ["eda", "measured", "python for data: key topic 3", "python for data"] },
        { q: "Which level does 'Python for Data: Key Topic 3' belong to?", answers: ["python for data", "python"] },
        { q: "Type 'measured' to confirm the key concept from this topic.", answers: ["measured", "eda"] },
      ] },
    ] },
    { title: "Data Cleaning", topics: [
      { title: "Data Cleaning: Key Topic 1", body: "Outlier Rule: Values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR are flagged as statistical outliers. Causation: Pearson correlation (r in [−1, +1]) measures linear association only, never causal direction.", qs: [
        { q: "What is this topic mainly about? (keyword: iqr)", answers: ["iqr", "above", "data cleaning: key topic 1", "data cleaning"] },
        { q: "Which level does 'Data Cleaning: Key Topic 1' belong to?", answers: ["data cleaning", "data"] },
        { q: "Type 'above' to confirm the key concept from this topic.", answers: ["above", "iqr"] },
      ] },
      { title: "Data Cleaning: Key Topic 2", body: "CodeLevel Data Science Notes & Practice Guide Page 1 of 3 PRACTICE EXERCISE 2: STATISTICAL REASONING 1. If a dataset has Q1 = 20 and Q3 = 40, what is the upper outlier fence using the 1.5 × IQR rule?", qs: [
        { q: "What is this topic mainly about? (keyword: practice)", answers: ["practice", "data", "data cleaning: key topic 2", "data cleaning"] },
        { q: "Which level does 'Data Cleaning: Key Topic 2' belong to?", answers: ["data cleaning", "data"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "practice"] },
      ] },
      { title: "Data Cleaning: Key Topic 3", body: "Explain why a strong positive correlation between ice cream sales and swimming pool attendance does not imply causation: Topic 3: Feature Engineering, Data Leakage & Train/Test Splits Always split datasets into training and test sets before fitting scalers, encoders, or imputers. Computing statistics across the full dataset prior to splitting causes data leakage, inflating validation scores artificially. from sklearn.model_selection import train_test_split from sklearn.preprocessing import StandardScaler X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42) scaler = StandardScaler() X_train_scaled = scaler.fit_transform(X_train) X_test_scaled = scaler.transform(X_test) PRACTICE EXERCISE 3: LEAKAGE-FREE PIPELINES 1.", qs: [
        { q: "What is this topic mainly about? (keyword: test)", answers: ["test", "train", "data cleaning: key topic 3", "data cleaning"] },
        { q: "Which level does 'Data Cleaning: Key Topic 3' belong to?", answers: ["data cleaning", "data"] },
        { q: "Type 'train' to confirm the key concept from this topic.", answers: ["train", "test"] },
      ] },
    ] },
    { title: "Visualization", topics: [
      { title: "Visualization: Key Topic 1", body: "Why must we call scaler.transform(X_test) instead of scaler.fit_transform(X_test)? Name two encoding methods used to convert categorical text columns into numeric model features: CodeLevel Data Science Notes & Practice Guide Page 2 of 3 Topic 4: Model Evaluation Metrics Choosing the right metric depends on problem type and class balance.", qs: [
        { q: "What is this topic mainly about? (keyword: model)", answers: ["model", "test", "visualization: key topic 1", "visualization"] },
        { q: "Which level does 'Visualization: Key Topic 1' belong to?", answers: ["visualization"] },
        { q: "Type 'test' to confirm the key concept from this topic.", answers: ["test", "model"] },
      ] },
      { title: "Visualization: Key Topic 2", body: "Metric Formula & Best Use Case Precision TP ÷ (TP + FP) — critical when false positives are costly (e.g., spam filters). Recall (Sensitivity) TP ÷ (TP + FN) — critical when missing positive cases is dangerous (e.g., disease screening).", qs: [
        { q: "What is this topic mainly about? (keyword: critical)", answers: ["critical", "e.g", "visualization: key topic 2", "visualization"] },
        { q: "Which level does 'Visualization: Key Topic 2' belong to?", answers: ["visualization"] },
        { q: "Type 'e.g' to confirm the key concept from this topic.", answers: ["e.g", "critical"] },
      ] },
      { title: "Visualization: Key Topic 3", body: "F1-Score Harmonic mean of Precision and Recall: 2 × (P × R) ÷ (P + R) for imbalanced classes. RMSE Root Mean Squared Error for regression tasks, penalizing large prediction errors heavily.", qs: [
        { q: "What is this topic mainly about? (keyword: mean)", answers: ["mean", "classes", "visualization: key topic 3", "visualization"] },
        { q: "Which level does 'Visualization: Key Topic 3' belong to?", answers: ["visualization"] },
        { q: "Type 'classes' to confirm the key concept from this topic.", answers: ["classes", "mean"] },
      ] },
    ] },
    { title: "ML Basics", topics: [
      { title: "ML Basics: Key Topic 1", body: "PRACTICE EXERCISE 4: EVALUATING PREDICTIONS 1. Why is raw Accuracy misleading on a fraud dataset where 99.5% of transactions are legitimate?", qs: [
        { q: "What is this topic mainly about? (keyword: accuracy)", answers: ["accuracy", "dataset", "ml basics: key topic 1", "ml basics"] },
        { q: "Which level does 'ML Basics: Key Topic 1' belong to?", answers: ["ml basics", "ml"] },
        { q: "Type 'dataset' to confirm the key concept from this topic.", answers: ["dataset", "accuracy"] },
      ] },
      { title: "ML Basics: Key Topic 2", body: "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: calculate)", answers: ["calculate", "data", "ml basics: key topic 2", "ml basics"] },
        { q: "Which level does 'ML Basics: Key Topic 2' belong to?", answers: ["ml basics", "ml"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "calculate"] },
      ] },
      { title: "ML Basics: Key Topic 3", body: "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: calculate)", answers: ["calculate", "data", "ml basics: key topic 3", "ml basics"] },
        { q: "Which level does 'ML Basics: Key Topic 3' belong to?", answers: ["ml basics", "ml"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "calculate"] },
      ] },
    ] },
    { title: "Mini Project", topics: [
      { title: "Mini Project: Key Topic 1", body: "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: calculate)", answers: ["calculate", "data", "mini project: key topic 1", "mini project"] },
        { q: "Which level does 'Mini Project: Key Topic 1' belong to?", answers: ["mini project", "mini"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "calculate"] },
      ] },
      { title: "Mini Project: Key Topic 2", body: "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: calculate)", answers: ["calculate", "data", "mini project: key topic 2", "mini project"] },
        { q: "Which level does 'Mini Project: Key Topic 2' belong to?", answers: ["mini project", "mini"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "calculate"] },
      ] },
      { title: "Mini Project: Key Topic 3", body: "Calculate Precision and Recall given TP = 40, FP = 10, and FN = 20: CodeLevel Data Science Notes & Practice Guide Page 3 of 3", qs: [
        { q: "What is this topic mainly about? (keyword: calculate)", answers: ["calculate", "data", "mini project: key topic 3", "mini project"] },
        { q: "Which level does 'Mini Project: Key Topic 3' belong to?", answers: ["mini project", "mini"] },
        { q: "Type 'data' to confirm the key concept from this topic.", answers: ["data", "calculate"] },
      ] },
    ] },
  ],
  "github": [
    { title: "Git Basics", topics: [
      { title: "Git Basics: Key Topic 1", body: "CODELEVEL NOTES • VERSION CONTROL & COLLABORATION Complete Git & GitHub Notes & Practice Guide Three-tree workflow, branching & merging, pull requests, remote sync, GitHub Actions CI, and terminal exercises.", qs: [
        { q: "What is this topic mainly about? (keyword: github)", answers: ["github", "actions", "git basics: key topic 1", "git basics"] },
        { q: "Which level does 'Git Basics: Key Topic 1' belong to?", answers: ["git basics", "git"] },
        { q: "Type 'actions' to confirm the key concept from this topic.", answers: ["actions", "github"] },
      ] },
      { title: "Git Basics: Key Topic 2", body: "Topic 1: Git Three-Tree Architecture & Core Commits Git tracks project snapshots across three local areas: the Working Directory (edited files), the Staging Area / Index (git add), and the Local Repository (git commit).", qs: [
        { q: "What is this topic mainly about? (keyword: git)", answers: ["git", "local", "git basics: key topic 2", "git basics"] },
        { q: "Which level does 'Git Basics: Key Topic 2' belong to?", answers: ["git basics", "git"] },
        { q: "Type 'local' to confirm the key concept from this topic.", answers: ["local", "git"] },
      ] },
      { title: "Git Basics: Key Topic 3", body: "Always include a .gitignore file to exclude node_modules/, .env secrets, and build artifacts. git init git status git add index.html styles.css git commit -m \"feat: add responsive navigation header\" PRACTICE EXERCISE 1: STAGING & COMMITS 1.", qs: [
        { q: "What is this topic mainly about? (keyword: git)", answers: ["git", "add", "git basics: key topic 3", "git basics"] },
        { q: "Which level does 'Git Basics: Key Topic 3' belong to?", answers: ["git basics", "git"] },
        { q: "Type 'add' to confirm the key concept from this topic.", answers: ["add", "git"] },
      ] },
    ] },
    { title: "Commits & Branches", topics: [
      { title: "Commits & Branches: Key Topic 1", body: "Why does Git separate git add (staging) from git commit instead of committing every modified file automatically?", qs: [
        { q: "What is this topic mainly about? (keyword: git)", answers: ["git", "add", "commits & branches: key topic 1", "commits & branches"] },
        { q: "Which level does 'Commits & Branches: Key Topic 1' belong to?", answers: ["commits & branches", "commits"] },
        { q: "Type 'add' to confirm the key concept from this topic.", answers: ["add", "git"] },
      ] },
      { title: "Commits & Branches: Key Topic 2", body: "Write the terminal commands to initialize a repository, stage all files, and create an initial commit: Topic 2: Branching, Merging & Conflict Resolution Branches isolate feature development or bug fixes from the stable main branch.", qs: [
        { q: "What is this topic mainly about? (keyword: all)", answers: ["all", "branch", "commits & branches: key topic 2", "commits & branches"] },
        { q: "Which level does 'Commits & Branches: Key Topic 2' belong to?", answers: ["commits & branches", "commits"] },
        { q: "Type 'branch' to confirm the key concept from this topic.", answers: ["branch", "all"] },
      ] },
      { title: "Commits & Branches: Key Topic 3", body: "When two branches edit the same lines of a file, Git pauses the merge and inserts conflict markers (<<<<<<<, =======, >>>>>>>) for manual resolution. git switch -c feat/user-profile # make edits and commit git switch main git merge feat/user-profile CodeLevel GitHub Notes & Practice Guide Page 1 of 2 PRACTICE EXERCISE 2: BRANCH WORKFLOW 1.", qs: [
        { q: "What is this topic mainly about? (keyword: git)", answers: ["git", "feat", "commits & branches: key topic 3", "commits & branches"] },
        { q: "Which level does 'Commits & Branches: Key Topic 3' belong to?", answers: ["commits & branches", "commits"] },
        { q: "Type 'feat' to confirm the key concept from this topic.", answers: ["feat", "git"] },
      ] },
    ] },
    { title: "GitHub Setup", topics: [
      { title: "GitHub Setup: Key Topic 1", body: "What is the diﬀerence between a fast-forward merge and a 3-way merge commit?", qs: [
        { q: "What is this topic mainly about? (keyword: merge)", answers: ["merge", "commit", "github setup: key topic 1", "github setup"] },
        { q: "Which level does 'GitHub Setup: Key Topic 1' belong to?", answers: ["github setup", "github"] },
        { q: "Type 'commit' to confirm the key concept from this topic.", answers: ["commit", "merge"] },
      ] },
      { title: "GitHub Setup: Key Topic 2", body: "Write the commands to create and switch to a branch named fix/login-bug, then delete it after merging: Topic 3: Remotes, Pull Requests & GitHub Actions CI GitHub hosts remote repositories for team collaboration via Forks, Pull Requests (PRs), code reviews, and automated GitHub Actions workflows stored under .github/workflows/. git remote add origin https://github.com/user/repo.git git push -u origin feat/user-profile git pull --rebase origin main PRACTICE EXERCISE 3: COLLABORATION & REMOTE SYNC 1.", qs: [
        { q: "What is this topic mainly about? (keyword: github)", answers: ["github", "git", "github setup: key topic 2", "github setup"] },
        { q: "Which level does 'GitHub Setup: Key Topic 2' belong to?", answers: ["github setup", "github"] },
        { q: "Type 'git' to confirm the key concept from this topic.", answers: ["git", "github"] },
      ] },
      { title: "GitHub Setup: Key Topic 3", body: "Explain the diﬀerence between git fetch and git pull.", qs: [
        { q: "What is this topic mainly about? (keyword: git)", answers: ["git", "erence", "github setup: key topic 3", "github setup"] },
        { q: "Which level does 'GitHub Setup: Key Topic 3' belong to?", answers: ["github setup", "github"] },
        { q: "Type 'erence' to confirm the key concept from this topic.", answers: ["erence", "git"] },
      ] },
    ] },
    { title: "Pull Requests", topics: [
      { title: "Pull Requests: Key Topic 1", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "pull requests: key topic 1", "pull requests"] },
        { q: "Which level does 'Pull Requests: Key Topic 1' belong to?", answers: ["pull requests", "pull"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
      { title: "Pull Requests: Key Topic 2", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "pull requests: key topic 2", "pull requests"] },
        { q: "Which level does 'Pull Requests: Key Topic 2' belong to?", answers: ["pull requests", "pull"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
      { title: "Pull Requests: Key Topic 3", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "pull requests: key topic 3", "pull requests"] },
        { q: "Which level does 'Pull Requests: Key Topic 3' belong to?", answers: ["pull requests", "pull"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
    ] },
    { title: "Cheat Sheet", topics: [
      { title: "Cheat Sheet: Key Topic 1", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "cheat sheet: key topic 1", "cheat sheet"] },
        { q: "Which level does 'Cheat Sheet: Key Topic 1' belong to?", answers: ["cheat sheet", "cheat"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
      { title: "Cheat Sheet: Key Topic 2", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "cheat sheet: key topic 2", "cheat sheet"] },
        { q: "Which level does 'Cheat Sheet: Key Topic 2' belong to?", answers: ["cheat sheet", "cheat"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
      { title: "Cheat Sheet: Key Topic 3", body: "List the 4-step Pull Request workflow when contributing to an open-source repository you do not have write access to: CodeLevel GitHub Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: access)", answers: ["access", "contributing", "cheat sheet: key topic 3", "cheat sheet"] },
        { q: "Which level does 'Cheat Sheet: Key Topic 3' belong to?", answers: ["cheat sheet", "cheat"] },
        { q: "Type 'contributing' to confirm the key concept from this topic.", answers: ["contributing", "access"] },
      ] },
    ] },
  ],
  "msqs": [
    { title: "Aptitude", topics: [
      { title: "Aptitude: Key Topic 1", body: "Microsoft On-Campus Questions Notes Microsoft On-Campus Questions Notes Chapter 1: Aptitude - Practice logical reasoning, number series, and basic quantitative problem Chapter 2: Coding Basics - Revise loops, arrays, strings, functions, and time complexity.", qs: [
        { q: "What is this topic mainly about? (keyword: microsoft)", answers: ["microsoft", "on-campus", "aptitude: key topic 1", "aptitude"] },
        { q: "Which level does 'Aptitude: Key Topic 1' belong to?", answers: ["aptitude"] },
        { q: "Type 'on-campus' to confirm the key concept from this topic.", answers: ["on-campus", "microsoft"] },
      ] },
      { title: "Aptitude: Key Topic 2", body: "Chapter 3: DSA Questions - Understand stack, queue, linked list, trees, and common patterns.", qs: [
        { q: "What is this topic mainly about? (keyword: common)", answers: ["common", "dsa", "aptitude: key topic 2", "aptitude"] },
        { q: "Which level does 'Aptitude: Key Topic 2' belong to?", answers: ["aptitude"] },
        { q: "Type 'dsa' to confirm the key concept from this topic.", answers: ["dsa", "common"] },
      ] },
      { title: "Aptitude: Key Topic 3", body: "Chapter 4: Technical Questions - Prepare OS, DBMS, OOP, and networking fundamentals.", qs: [
        { q: "What is this topic mainly about? (keyword: dbms)", answers: ["dbms", "fundamentals", "aptitude: key topic 3", "aptitude"] },
        { q: "Which level does 'Aptitude: Key Topic 3' belong to?", answers: ["aptitude"] },
        { q: "Type 'fundamentals' to confirm the key concept from this topic.", answers: ["fundamentals", "dbms"] },
      ] },
    ] },
    { title: "Coding Basics", topics: [
      { title: "Coding Basics: Key Topic 1", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "coding basics: key topic 1", "coding basics"] },
        { q: "Which level does 'Coding Basics: Key Topic 1' belong to?", answers: ["coding basics", "coding"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "Coding Basics: Key Topic 2", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "coding basics: key topic 2", "coding basics"] },
        { q: "Which level does 'Coding Basics: Key Topic 2' belong to?", answers: ["coding basics", "coding"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "Coding Basics: Key Topic 3", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "coding basics: key topic 3", "coding basics"] },
        { q: "Which level does 'Coding Basics: Key Topic 3' belong to?", answers: ["coding basics", "coding"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
    ] },
    { title: "DSA Questions", topics: [
      { title: "DSA Questions: Key Topic 1", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "dsa questions: key topic 1", "dsa questions"] },
        { q: "Which level does 'DSA Questions: Key Topic 1' belong to?", answers: ["dsa questions", "dsa"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "DSA Questions: Key Topic 2", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "dsa questions: key topic 2", "dsa questions"] },
        { q: "Which level does 'DSA Questions: Key Topic 2' belong to?", answers: ["dsa questions", "dsa"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "DSA Questions: Key Topic 3", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "dsa questions: key topic 3", "dsa questions"] },
        { q: "Which level does 'DSA Questions: Key Topic 3' belong to?", answers: ["dsa questions", "dsa"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
    ] },
    { title: "Technical Questions", topics: [
      { title: "Technical Questions: Key Topic 1", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "technical questions: key topic 1", "technical questions"] },
        { q: "Which level does 'Technical Questions: Key Topic 1' belong to?", answers: ["technical questions", "technical"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "Technical Questions: Key Topic 2", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "technical questions: key topic 2", "technical questions"] },
        { q: "Which level does 'Technical Questions: Key Topic 2' belong to?", answers: ["technical questions", "technical"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "Technical Questions: Key Topic 3", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "technical questions: key topic 3", "technical questions"] },
        { q: "Which level does 'Technical Questions: Key Topic 3' belong to?", answers: ["technical questions", "technical"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
    ] },
    { title: "HR & Interview", topics: [
      { title: "HR & Interview: Key Topic 1", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "hr & interview: key topic 1", "hr & interview"] },
        { q: "Which level does 'HR & Interview: Key Topic 1' belong to?", answers: ["hr & interview", "hr"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "HR & Interview: Key Topic 2", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "hr & interview: key topic 2", "hr & interview"] },
        { q: "Which level does 'HR & Interview: Key Topic 2' belong to?", answers: ["hr & interview", "hr"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
      { title: "HR & Interview: Key Topic 3", body: "Chapter 5: HR and Interview - Explain projects clearly, be honest, and communicate confidently.", qs: [
        { q: "What is this topic mainly about? (keyword: clearly)", answers: ["clearly", "communicate", "hr & interview: key topic 3", "hr & interview"] },
        { q: "Which level does 'HR & Interview: Key Topic 3' belong to?", answers: ["hr & interview", "hr"] },
        { q: "Type 'communicate' to confirm the key concept from this topic.", answers: ["communicate", "clearly"] },
      ] },
    ] },
  ],
  "resume": [
    { title: "Resume Basics", topics: [
      { title: "Resume Basics: Key Topic 1", body: "Resume Template Notes Resume Template Notes Chapter 1: Resume Basics - A resume should be clear, honest, and usually one page for beginners Chapter 2: Sections and Format - Include contact, summary, skills, projects, education, and exp Chapter 3: Templates - Use clean layout, consistent fonts, and enough white space.", qs: [
        { q: "What is this topic mainly about? (keyword: resume)", answers: ["resume", "template", "resume basics: key topic 1", "resume basics"] },
        { q: "Which level does 'Resume Basics: Key Topic 1' belong to?", answers: ["resume basics", "resume"] },
        { q: "Type 'template' to confirm the key concept from this topic.", answers: ["template", "resume"] },
      ] },
      { title: "Resume Basics: Key Topic 2", body: "Chapter 4: Examples - Write strong bullet points with action verbs and measurable results.", qs: [
        { q: "What is this topic mainly about? (keyword: action)", answers: ["action", "bullet", "resume basics: key topic 2", "resume basics"] },
        { q: "Which level does 'Resume Basics: Key Topic 2' belong to?", answers: ["resume basics", "resume"] },
        { q: "Type 'bullet' to confirm the key concept from this topic.", answers: ["bullet", "action"] },
      ] },
      { title: "Resume Basics: Key Topic 3", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "resume basics: key topic 3", "resume basics"] },
        { q: "Which level does 'Resume Basics: Key Topic 3' belong to?", answers: ["resume basics", "resume"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
    ] },
    { title: "Sections & Format", topics: [
      { title: "Sections & Format: Key Topic 1", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "sections & format: key topic 1", "sections & format"] },
        { q: "Which level does 'Sections & Format: Key Topic 1' belong to?", answers: ["sections & format", "sections"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Sections & Format: Key Topic 2", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "sections & format: key topic 2", "sections & format"] },
        { q: "Which level does 'Sections & Format: Key Topic 2' belong to?", answers: ["sections & format", "sections"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Sections & Format: Key Topic 3", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "sections & format: key topic 3", "sections & format"] },
        { q: "Which level does 'Sections & Format: Key Topic 3' belong to?", answers: ["sections & format", "sections"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
    ] },
    { title: "Templates", topics: [
      { title: "Templates: Key Topic 1", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "templates: key topic 1", "templates"] },
        { q: "Which level does 'Templates: Key Topic 1' belong to?", answers: ["templates"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Templates: Key Topic 2", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "templates: key topic 2", "templates"] },
        { q: "Which level does 'Templates: Key Topic 2' belong to?", answers: ["templates"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Templates: Key Topic 3", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "templates: key topic 3", "templates"] },
        { q: "Which level does 'Templates: Key Topic 3' belong to?", answers: ["templates"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
    ] },
    { title: "Examples", topics: [
      { title: "Examples: Key Topic 1", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "examples: key topic 1", "examples"] },
        { q: "Which level does 'Examples: Key Topic 1' belong to?", answers: ["examples"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Examples: Key Topic 2", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "examples: key topic 2", "examples"] },
        { q: "Which level does 'Examples: Key Topic 2' belong to?", answers: ["examples"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Examples: Key Topic 3", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "examples: key topic 3", "examples"] },
        { q: "Which level does 'Examples: Key Topic 3' belong to?", answers: ["examples"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
    ] },
    { title: "Final Check", topics: [
      { title: "Final Check: Key Topic 1", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "final check: key topic 1", "final check"] },
        { q: "Which level does 'Final Check: Key Topic 1' belong to?", answers: ["final check", "final"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Final Check: Key Topic 2", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "final check: key topic 2", "final check"] },
        { q: "Which level does 'Final Check: Key Topic 2' belong to?", answers: ["final check", "final"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
      { title: "Final Check: Key Topic 3", body: "Chapter 5: Final Check - Proofread spelling, export as PDF, and tailor resume to the role.", qs: [
        { q: "What is this topic mainly about? (keyword: check)", answers: ["check", "export", "final check: key topic 3", "final check"] },
        { q: "Which level does 'Final Check: Key Topic 3' belong to?", answers: ["final check", "final"] },
        { q: "Type 'export' to confirm the key concept from this topic.", answers: ["export", "check"] },
      ] },
    ] },
  ],
  "theory": [
    { title: "Operating Systems", topics: [
      { title: "Operating Systems: Key Topic 1", body: "CODELEVEL NOTES • CORE CONCEPTUAL THEORY Complete Theory Notes & Practice Guide Abstractions, trade-oﬀs & invariants, asymptotic complexity, state & concurrency, and conceptual exercises. Topic 1: Abstraction, Invariants & Trade-Oﬀs Theory distills complex systems into clean mental models so you can reason about behavior before writing or debugging code.", qs: [
        { q: "What is this topic mainly about? (keyword: theory)", answers: ["theory", "conceptual", "operating systems: key topic 1", "operating systems"] },
        { q: "Which level does 'Operating Systems: Key Topic 1' belong to?", answers: ["operating systems", "operating"] },
        { q: "Type 'conceptual' to confirm the key concept from this topic.", answers: ["conceptual", "theory"] },
      ] },
      { title: "Operating Systems: Key Topic 2", body: "An abstraction hides low-level implementation details behind a clear interface, while an invariant is a condition that remains true before and after every valid operation (such as a bank balance never dropping below zero unless overdraft is explicitly enabled). Engineering Trade-Oﬀs: Almost every design decision trades one property for another— such as time vs. memory, simplicity vs. flexibility, or strong consistency vs. lower latency.", qs: [
        { q: "What is this topic mainly about? (keyword: every)", answers: ["every", "abstraction", "operating systems: key topic 2", "operating systems"] },
        { q: "Which level does 'Operating Systems: Key Topic 2' belong to?", answers: ["operating systems", "operating"] },
        { q: "Type 'abstraction' to confirm the key concept from this topic.", answers: ["abstraction", "every"] },
      ] },
      { title: "Operating Systems: Key Topic 3", body: "PRACTICE EXERCISE 1: MENTAL MODELS & INVARIANTS 1. Define a system invariant and give one concrete example from a shopping cart or queue.", qs: [
        { q: "What is this topic mainly about? (keyword: cart)", answers: ["cart", "concrete", "operating systems: key topic 3", "operating systems"] },
        { q: "Which level does 'Operating Systems: Key Topic 3' belong to?", answers: ["operating systems", "operating"] },
        { q: "Type 'concrete' to confirm the key concept from this topic.", answers: ["concrete", "cart"] },
      ] },
    ] },
    { title: "DBMS", topics: [
      { title: "DBMS: Key Topic 1", body: "Explain the classic time vs. space trade-oﬀ using caching or precomputation as an example: Topic 2: Algorithmic Complexity (Time & Space Big-O) Asymptotic notation (Big-O) describes how runtime operations or memory usage grow as input size n becomes large, focusing on growth rate rather than hardware speed. O(1) constant time, O(log n) logarithmic (halving search space each step), O(n) linear scan, O(n log n) eﬃcient sorting, and O(n2) nested pair comparisons.", qs: [
        { q: "What is this topic mainly about? (keyword: space)", answers: ["space", "time", "dbms: key topic 1", "dbms"] },
        { q: "Which level does 'DBMS: Key Topic 1' belong to?", answers: ["dbms"] },
        { q: "Type 'time' to confirm the key concept from this topic.", answers: ["time", "space"] },
      ] },
      { title: "DBMS: Key Topic 2", body: "Complete Theory Notes & Practice Guide Page 1 of 2 PRACTICE EXERCISE 2: GROWTH RATES 1. Order these growth rates from slowest to fastest growth as n increases: O(n2), O(1), O(n), O(log n).", qs: [
        { q: "What is this topic mainly about? (keyword: growth)", answers: ["growth", "practice", "dbms: key topic 2", "dbms"] },
        { q: "Which level does 'DBMS: Key Topic 2' belong to?", answers: ["dbms"] },
        { q: "Type 'practice' to confirm the key concept from this topic.", answers: ["practice", "growth"] },
      ] },
      { title: "DBMS: Key Topic 3", body: "Why does a nested loop over an array of length n generally scale as O(n2)? Topic 3: State, Determinism & Concurrency State is the stored data of a system at a given moment.", qs: [
        { q: "What is this topic mainly about? (keyword: state)", answers: ["state", "array", "dbms: key topic 3", "dbms"] },
        { q: "Which level does 'DBMS: Key Topic 3' belong to?", answers: ["dbms"] },
        { q: "Type 'array' to confirm the key concept from this topic.", answers: ["array", "state"] },
      ] },
    ] },
    { title: "Computer Networks", topics: [
      { title: "Computer Networks: Key Topic 1", body: "Deterministic functions always return the exact same output for identical inputs without hidden side eﬀects, making them easier to test and reason about. When multiple execution paths access shared mutable state concurrently, race conditions can occur without proper synchronization.", qs: [
        { q: "What is this topic mainly about? (keyword: without)", answers: ["without", "access", "computer networks: key topic 1", "computer networks"] },
        { q: "Which level does 'Computer Networks: Key Topic 1' belong to?", answers: ["computer networks", "computer"] },
        { q: "Type 'access' to confirm the key concept from this topic.", answers: ["access", "without"] },
      ] },
      { title: "Computer Networks: Key Topic 2", body: "PRACTICE EXERCISE 3: STATE & RACE CONDITIONS 1. What is a race condition when two threads or async tasks read and write a shared counter simultaneously?", qs: [
        { q: "What is this topic mainly about? (keyword: race)", answers: ["race", "async", "computer networks: key topic 2", "computer networks"] },
        { q: "Which level does 'Computer Networks: Key Topic 2' belong to?", answers: ["computer networks", "computer"] },
        { q: "Type 'async' to confirm the key concept from this topic.", answers: ["async", "race"] },
      ] },
      { title: "Computer Networks: Key Topic 3", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "computer networks: key topic 3", "computer networks"] },
        { q: "Which level does 'Computer Networks: Key Topic 3' belong to?", answers: ["computer networks", "computer"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
    ] },
    { title: "OOP Concepts", topics: [
      { title: "OOP Concepts: Key Topic 1", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "oop concepts: key topic 1", "oop concepts"] },
        { q: "Which level does 'OOP Concepts: Key Topic 1' belong to?", answers: ["oop concepts", "oop"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
      { title: "OOP Concepts: Key Topic 2", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "oop concepts: key topic 2", "oop concepts"] },
        { q: "Which level does 'OOP Concepts: Key Topic 2' belong to?", answers: ["oop concepts", "oop"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
      { title: "OOP Concepts: Key Topic 3", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "oop concepts: key topic 3", "oop concepts"] },
        { q: "Which level does 'OOP Concepts: Key Topic 3' belong to?", answers: ["oop concepts", "oop"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
    ] },
    { title: "Practice Questions", topics: [
      { title: "Practice Questions: Key Topic 1", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "practice questions: key topic 1", "practice questions"] },
        { q: "Which level does 'Practice Questions: Key Topic 1' belong to?", answers: ["practice questions", "practice"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
      { title: "Practice Questions: Key Topic 2", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "practice questions: key topic 2", "practice questions"] },
        { q: "Which level does 'Practice Questions: Key Topic 2' belong to?", answers: ["practice questions", "practice"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
      { title: "Practice Questions: Key Topic 3", body: "State why pure / deterministic functions simplify unit testing and debugging: Complete Theory Notes & Practice Guide Page 2 of 2", qs: [
        { q: "What is this topic mainly about? (keyword: complete)", answers: ["complete", "debugging", "practice questions: key topic 3", "practice questions"] },
        { q: "Which level does 'Practice Questions: Key Topic 3' belong to?", answers: ["practice questions", "practice"] },
        { q: "Type 'debugging' to confirm the key concept from this topic.", answers: ["debugging", "complete"] },
      ] },
    ] },
  ],
};