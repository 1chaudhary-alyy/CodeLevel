// All courses live here. Change title, price, description or levels and the whole website updates.
const COURSES = [
  {id:"web", title:"Web Development", price:3000, hot:1, desc:"Build your own website with HTML, CSS and JavaScript.", levels:["HTML Basics","CSS Styling","JavaScript","Real Project","Hosting & Portfolio"]},
  {id:"ai", title:"AI Tools & ChatGPT", price:2800, hot:1, desc:"Use AI tools to work faster and earn more.", levels:["AI Basics","ChatGPT Prompts","AI for Content","AI for Business","Earning with AI"]},
  {id:"javascript", title:"JavaScript", price:2800, hot:1, desc:"Learn JavaScript, the language that brings websites to life.", levels:["JS Basics","Functions & Arrays","DOM & Events","Async & APIs","Mini Projects"]},
  {id:"geo", title:"GEO (AI Search)", price:2800, hot:1, desc:"Get your brand mentioned in answers from ChatGPT, Gemini and other AI tools.", levels:["GEO Basics","How AI Finds Sources","Content for AI","Brand & Citations","GEO Project"]},
  {id:"freelance", title:"Freelancing", price:2500, hot:1, desc:"Set up your Fiverr and Upwork profile and land your first order.", levels:["Freelancing Basics","Profile & Gig","Finding Clients","Delivering Work","Growing Income"]},
  {id:"graphic", title:"Graphic Designing", price:2500, hot:1, desc:"Learn to design logos, posters and social media graphics.", levels:["Design Basics","Photoshop","Illustrator","Logo & Branding","Client Projects"]},
  {id:"typescript", title:"TypeScript", price:2500, hot:1, desc:"Write cleaner, safer JavaScript by adding types.", levels:["Types Basics","Interfaces","Functions & Generics","Classes","TS Project"]},
  {id:"tailwind", title:"Tailwind CSS", price:2500, hot:1, desc:"Build modern designs directly in HTML with utility classes.", levels:["Tailwind Setup","Spacing & Colors","Flex & Grid","Responsive Design","Landing Page"]},
  {id:"aeo", title:"AEO (Answer Engines)", price:2500, hot:1, desc:"Get your website shown in direct answers to search questions.", levels:["AEO Basics","Question Research","Featured Answers","Schema & FAQ","AEO Project"]},
  {id:"marketing", title:"Digital Marketing", price:2000, desc:"Grow a business with social media and ads.", levels:["Marketing Basics","Social Media","Facebook Ads","SEO Basics","Campaign Project"]},
  {id:"seo", title:"SEO", price:2000, desc:"Rank higher on Google with keywords, content and links.", levels:["SEO Basics","Keyword Research","On-Page SEO","Off-Page & Links","Technical SEO"]},
  {id:"video", title:"Video Editing", price:2000, desc:"Edit Reels and YouTube videos like a pro.", levels:["Editing Basics","Cuts & Timeline","Audio & Effects","Reels & Shorts","Client Project"]},
  {id:"python", title:"Python Programming", price:2000, desc:"Learn programming from scratch with Python.", levels:["Python Basics","Conditions & Loops","Functions","Files & Data","Mini Projects"]},
  {id:"java", title:"Java Programming", price:2000, desc:"Learn Java, OOP and how to build apps.", levels:["Java Basics","Control Flow","OOP","Collections","Mini Projects"]},
  {id:"cpp", title:"C++ Programming", price:2000, desc:"Learn C++ from the basics to object-oriented programming.", levels:["C++ Basics","Conditions & Loops","Functions & Arrays","Pointers & OOP","Mini Projects"]},
  {id:"bootstrap", title:"Bootstrap", price:1500, desc:"Build mobile-friendly websites quickly with Bootstrap.", levels:["Bootstrap Intro","Grid & Layout","Components","Forms & Navbar","Real Website"]},
  {id:"excel", title:"MS Office & Excel", price:1500, desc:"Everyday Word, Excel and PowerPoint skills.", levels:["Word","Excel Basics","Excel Formulas","PowerPoint","Office Project"]},
  {id:"html", title:"HTML (One Shot)", price:1000, desc:"Learn HTML from start to finish in one course.", levels:["HTML Intro","Tags & Text","Links & Images","Forms & Tables","Mini Website"]},
  {id:"css", title:"CSS (One Shot)", price:1000, desc:"Style beautiful websites with CSS, all in one course.", levels:["CSS Intro","Colors & Fonts","Box Model","Flexbox & Grid","Mini Website"]},
  {id:"pyoneshot", title:"Python (One Shot)", price:1000, desc:"The complete Python course in one go.", levels:["Python Basics","Conditions & Loops","Functions","Files & Data","Mini Projects"]},
  {id:"sql", title:"SQL (One Shot)", price:1000, desc:"Learn to query and manage data in a database.", levels:["SQL Intro","SELECT & Filters","Joins","Group & Aggregate","Practice Queries"]},
  {id:"javavideo", title:"Java (Video Course)", price:1000, desc:"A video lecture series on Java.", levels:["Java Basics","Control Flow","OOP","Collections","Practice"]},
  {id:"jsquick", title:"JavaScript (Quick Course)", price:1000, desc:"A fast-paced JavaScript course for quick learners.", levels:["JS Basics","Functions & Arrays","DOM","Async & APIs","Mini Projects"]},
  {id:"datascience", title:"Data Science", price:1000, desc:"Understand data, clean it and draw useful conclusions.", levels:["Python for Data","Data Cleaning","Visualization","ML Basics","Mini Project"]},
  {id:"github", title:"GitHub Cheat Sheet", price:1000, desc:"The essential Git and GitHub commands in one place.", levels:["Git Basics","Commits & Branches","GitHub Setup","Pull Requests","Cheat Sheet"]},
  {id:"msqs", title:"Microsoft On-Campus Questions", price:1000, desc:"Prepare for on-campus hiring questions.", levels:["Aptitude","Coding Basics","DSA Questions","Technical Questions","HR & Interview"]},
  {id:"resume", title:"Resume Template", price:1000, desc:"Professional resume templates and tips.", levels:["Resume Basics","Sections & Format","Templates","Examples","Final Check"]},
  {id:"theory", title:"Theory Subjects", price:1000, desc:"Core CS theory subjects explained in simple words.", levels:["Operating Systems","DBMS","Computer Networks","OOP Concepts","Practice Questions"]},
];
function rs(n){ return 'Rs. ' + n.toLocaleString('en-US'); }

// Payment accounts. All use the same number and account title.
const PAY = {
  nayapay: { name: 'NayaPay', number: '0300 4858645', raw: '03004858645', title: 'Ali Hassan' },
  sadapay: { name: 'SadaPay', number: '0300 4858645', raw: '03004858645', title: 'Ali Hassan' },
  jazzcash: { name: 'JazzCash', number: '0300 4858645', raw: '03004858645', title: 'Ali Hassan' }
};

const WHATSAPP = '923004858645';
function waLink(t) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t); }

const SUPABASE = { 
  url: 'https://bddvweqdbrfezrmglewm.supabase.co', 
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkZHZ3ZXFkYnJmZXpybWdsZXdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyOTU2MzIsImV4cCI6MjExMTg3MTYzMn0.5BEDqxR9xquAADwSATEtdrP2V6BA-H00mQiYG_g-7kE' 
};

const DEMO_CODES = { 'DEMO1234': ['web'], 'DEMO5678': ['web', 'python'] };
const ADMIN_CODE = '786@lih@ss@n786';
const SITE = { brand:'CodeLevel', url:'https://codelevel.pk', email:'mkun9404@gmail.com', phone:'+923004858645', phoneShow:'+92 300 4858645' };
const ANALYTICS = { ga4:'' };


const CLASSES = [
  {
    id: '9th', title: '9th Class', price: 2000,
    desc: 'Complete 9th class live preparation with notes, tests and WhatsApp support.',
    subjects: ['Urdu', 'English', 'Mathematics', 'Physics', 'Biology', 'Chemistry', 'Islamiyat', 'Pakistan Studies', 'Computer', 'Tarjuma-tul-Quran']
  },
  {
    id: '10th', title: '10th Class', price: 2500,
    desc: 'Complete 10th class live preparation with notes, tests and WhatsApp support.',
    subjects: ['Urdu', 'English', 'Mathematics', 'Physics', 'Biology', 'Chemistry', 'Islamiyat', 'Pakistan Studies', 'Computer', 'Tarjuma-tul-Quran']
  },
  {
    id: '11th', title: '1st Year (11th Class)', price: 3000,
    desc: 'Complete 1st Year live preparation with notes, tests and WhatsApp support.',
    subjects: ['Urdu', 'English', 'Mathematics', 'Physics', 'Biology', 'Chemistry', 'Islamiyat', 'Pakistan Studies', 'Computer', 'Tarjuma-tul-Quran']
  },
  {
    id: '12th', title: '2nd Year (12th Class)', price: 3500,
    desc: 'Complete 2nd Year live preparation with notes, tests and WhatsApp support.',
    subjects: ['Urdu', 'English', 'Mathematics', 'Physics', 'Biology', 'Chemistry', 'Islamiyat', 'Pakistan Studies', 'Computer', 'Tarjuma-tul-Quran']
  }
];

const LIVE_COURSES = {
web: true, ai: true, javascript: true, geo: true, freelance: true, graphic: true, typescript: true, tailwind: true, aeo: true, marketing: true, seo: true, video: true, python: true, java: true, cpp: true, bootstrap: true, excel: true, html: true, css: true, pyoneshot: true, sql: true, javavideo: true, jsquick: true, datascience: true, github: true, msqs: true, resume: true, theory: true
};


function waClassLink(cls, subject) {
  var msg = 'Hello, I want to join live class.\\nClass: ' + cls + '\\nSubject: ' + (subject || 'All subjects') + '\\nPlease share payment details and schedule.';
  return waLink(msg);
}
function waLiveLink(courseTitle) {
  var msg = 'Hello, I want to join live section for ' + courseTitle + '. I have not paid yet. Please guide me about payment and timing.';
  return waLink(msg);
}
const NOTES = {
  web: [ { title: "HTML Notes (10 chapters)", file: "codelevel-html-notes.pdf" }, { title: "CSS Notes (10 chapters)", file: "codelevel-css-notes.pdf" }, { title: "JavaScript Notes (12 chapters)", file: "codelevel-javascript-notes.pdf" } ],
  html: [ { title: "HTML Notes (10 chapters)", file: "codelevel-html-notes.pdf" } ],
  css: [ { title: "CSS Notes (10 chapters)", file: "codelevel-css-notes.pdf" } ],
  javascript: [ { title: "JavaScript Notes (12 chapters)", file: "codelevel-javascript-notes.pdf" } ],
  jsquick: [ { title: "JavaScript Notes (12 chapters)", file: "codelevel-javascript-notes.pdf" } ],
  python: [ { title: "Python Notes (10 chapters)", file: "codelevel-python-notes.pdf" } ],
  pyoneshot: [ { title: "Python Notes (10 chapters)", file: "codelevel-python-notes.pdf" } ],
  sql: [ { title: "SQL Notes (8 chapters)", file: "codelevel-sql-notes.pdf" } ],
  java: [ { title: "Java Notes (9 chapters)", file: "codelevel-java-notes.pdf" } ],
  javavideo: [ { title: "Java Notes (9 chapters)", file: "codelevel-java-notes.pdf" } ],
  cpp: [ { title: "C++ Notes (9 chapters)", file: "codelevel-cpp-notes.pdf" } ],
  github: [ { title: "Git and GitHub Notes (8 chapters)", file: "codelevel-github-notes.pdf" } ],
  bootstrap: [ { title: "Bootstrap Notes (7 chapters)", file: "codelevel-bootstrap-notes.pdf" } ],
  tailwind: [ { title: "Tailwind CSS Notes (7 chapters)", file: "codelevel-tailwind-notes.pdf" } ],
  typescript: [ { title: "TypeScript Notes (7 chapters)", file: "codelevel-typescript-notes.pdf" } ],
  datascience: [ { title: "Data Science Notes (7 chapters)", file: "codelevel-datascience-notes.pdf" } ],
  ai: [ { title: "AI Tools Notes (7 chapters)", file: "codelevel-ai-notes.pdf" } ],
  geo: [ { title: "GEO Notes (7 chapters)", file: "codelevel-geo-notes.pdf" } ],
  aeo: [ { title: "AEO Notes (6 chapters)", file: "codelevel-aeo-notes.pdf" } ],
  seo: [ { title: "SEO Notes (7 chapters)", file: "codelevel-seo-notes.pdf" } ],
  marketing: [ { title: "Digital Marketing Notes (7 chapters)", file: "codelevel-marketing-notes.pdf" } ],
  freelance: [ { title: "Freelancing Notes (7 chapters)", file: "codelevel-freelance-notes.pdf" } ],
  graphic: [ { title: "Graphic Design Notes (7 chapters)", file: "codelevel-graphic-notes.pdf" } ],
  video: [ { title: "Video Editing Notes (7 chapters)", file: "codelevel-video-notes.pdf" } ],
  excel: [ { title: "MS Office and Excel Notes (7 chapters)", file: "codelevel-excel-notes.pdf" } ],
  msqs: [ { title: "Microsoft On-Campus Questions Notes", file: "codelevel-msqs-notes.pdf" } ],
  resume: [ { title: "Resume Template Notes", file: "codelevel-resume-notes.pdf" } ],
  theory: [ { title: "Complete Theory Notes & Practice Guide", file: "codelevel-theory-notes.pdf" } ],
};

// Live classes on-site (Jitsi Meet embed). No account needed for basic rooms.
const LIVE_ROOM = 'CodeLevelLiveRoom'; // unique room name; embedded on Html/live.html
const LIVE_SCHEDULE = [
  { id:'9th', title:'9th Class Live', subject:'All subjects', time:'Mon / Wed / Fri ? 6:00 PM', duration:'60 min', room: LIVE_ROOM },
  { id:'10th', title:'10th Class Live', subject:'All subjects', time:'Tue / Thu / Sat ? 6:00 PM', duration:'60 min', room: LIVE_ROOM },
  { id:'11th', title:'1st Year (11th) Live', subject:'All subjects', time:'Sat / Sun ? 5:00 PM', duration:'90 min', room: LIVE_ROOM },
  { id:'12th', title:'2nd Year (12th) Live', subject:'All subjects', time:'Sat / Sun ? 7:00 PM', duration:'90 min', room: LIVE_ROOM }
];
