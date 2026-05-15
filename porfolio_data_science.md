Build a stunning single-page portfolio/CV website using React + Vite (TypeScript optional).
The aesthetic is "Dark Terminal meets Data Visualization" — hacker-chic, glowing data streams,
modern editorial layout. No UI libraries (no MUI, no Antd). Use only:
- Framer Motion for animations
- React Icons for icons
- Pure CSS / CSS Modules for styling
- Google Fonts loaded via index.html

=======================
STACK REQUIREMENTS
=======================
- Framework: React 18 + Vite
- Animations: Framer Motion (npm i framer-motion)
- Icons: React Icons (npm i react-icons) — use Fi (Feather) and Si (Simple Icons) sets
- Fonts (add to index.html <head>):
    JetBrains Mono (weights 300,400,500,700) → headings, labels, terminal blocks
    DM Sans (weights 300,400,500,600) → body text
- No Tailwind, no Bootstrap, no CSS frameworks

=======================
CV DATA
=======================
Name: TRAN MINH PHU
Role: Data Science Intern
Phone: 0394163661
Email: tranminhphu2908qt@gmail.com
Location: TP.HCM, Vietnam
GitHub: https://github.com/Phu3390

OBJECTIVE:
  Information Systems student seeking Data Analyst / Data Science Internship.
  Background: backend development, database systems, analytical problem-solving.
  Skills focus: SQL, Python, Business Intelligence.
  Goal: transform data into meaningful insights and support decision-making.

EDUCATION:
  School: Saigon University (SGU)
  Major: Information Technology — Information Systems
  GPA: 2.54 / 4.0

SKILLS:
  Languages:   Java, JavaScript, HTML, CSS, Python
  Databases:   MySQL, SQL Server, PostgreSQL
  Frameworks:  Spring Boot, ReactJS, Pandas, NumPy, Scikit-learn, Matplotlib/Seaborn, Streamlit
  Tools:       Power BI, Excel, Git, VS Code, Google Docs

PROJECT:
  Title: House Price Prediction Model — Batdongsan.vn Dataset
  Type: Personal Project
  GitHub: https://github.com/Phu3390/House_Price_Analysis_and_Prediction
  Highlights:
    - ML-based prediction system (data cleaning, preprocessing, feature engineering)
    - Dataset features: location, area, rooms, property type, age, price
    - Stack: Pandas, NumPy, Scikit-learn, XGBoost (primary model)
    - Evaluation: RMSE, MAE, R², cross-validation, residual analysis
    - Power BI dashboard: geographic heatmaps, market trends, price distributions
    - Streamlit app: single/batch predictions + interactive data visualization
    - Future: SHAP explainability, geospatial enrichment, cloud deployment

LANGUAGE:
  English: Reading comprehension (technical documents)

=======================
DESIGN TOKENS (CSS variables in :root)
=======================
--bg:      #060b14
--bg2:     #0d1525
--bg3:     #111c30
--card:    #0f1e35
--border:  #1e3a5f
--accent:  #00e5a0   ← neon green (primary)
--accent2: #00b4d8   ← cyan (secondary)
--accent3: #7c3aed   ← purple (tertiary)
--text:    #e2e8f0
--muted:   #64748b
--mono:    'JetBrains Mono', monospace
--sans:    'DM Sans', sans-serif

=======================
LAYOUT & COMPONENTS
=======================
Create these components in src/components/:

1. Navbar.jsx
   - Fixed top, blur backdrop (backdrop-filter: blur(12px))
   - Logo: "~/phu.dev" in --mono, --accent color
   - Nav links: about | skills | projects | contact
   - Smooth scroll on click
   - Framer Motion: fadeDown on mount (y: -20 → 0)

2. Hero.jsx
   - Full viewport height (100vh)
   - Top-left: blinking green dot + "AVAILABLE FOR INTERNSHIP" label
   - Big name: "TRAN" then "MINH PHU" (accent color) with blinking cursor at end
     → Framer Motion: each letter animates in with staggerChildren (staggerDelay: 0.04s)
     → variant: hidden { opacity:0, y:40 } → visible { opacity:1, y:0 }
   - Role line styled as terminal command:
       $ role --current "Data Science Intern"
   - Short description paragraph (--muted color)
   - Contact pills row (email, phone, github, location) — pill style with border + icon
     → Framer Motion: staggered fadeUp (delay 0.05s each)
   - Two CTA buttons: "View GitHub" (filled) + "Contact Me" (outlined)
     → Framer Motion: whileHover scale 1.04, whileTap scale 0.97
   - Background: subtle CSS grid lines (linear-gradient dots) + scanline overlay

3. About.jsx  (section id="about")
   - Section label "// 01" + title "Education & Background"
   - Education card: school name, major as terminal-style label, GPA badge
     → Framer Motion: fadeUp on scroll (useInView trigger, once: true)
   - Terminal block showing JSON-style about data (objective, focus, goal)
     → Typing animation: use a custom useTypewriter hook
       hook receives string[], types each string then pauses 1.5s then types next
       blinking cursor at end

4. Skills.jsx  (section id="skills")
   - Section label "// 02" + title "Technical Skills"
   - 2-column CSS grid of skill groups (Languages, Databases, Frameworks, Tools)
   - Each group card: label + skill tag pills
     → Framer Motion: container staggerChildren 0.08s, each card fadeUp
   - On hover each skill tag: scale(1.08) + border brightens
   - Color coding: green tags for Languages/Tools, cyan for Databases, purple for Frameworks

5. Projects.jsx  (section id="projects")
   - Section label "// 03" + title "Featured Project"
   - Single project card with:
       Header: title + GitHub link (top-right)
       Body: bullet list of highlights (▸ prefix in accent color)
       Footer: tech badge row + GitHub button
   - Framer Motion: card slides up (y:60 → 0) + fade on scroll
   - On hover card: border glows (box-shadow: 0 0 24px rgba(0,229,160,0.12))
     → use whileHover in Framer Motion

6. Contact.jsx  (section id="contact")
   - Section label "// 04" + title "Get In Touch"
   - Terminal block with ./contact.sh --hire output showing all contact info
   - Two buttons: "Send Email" + "View GitHub"
   - Framer Motion: fadeUp on scroll

7. Footer.jsx
   - Simple centered footer with name + year + "Built with React + Vite"

=======================
GLOBAL ANIMATIONS (App.jsx or index.css)
=======================
- Page load: entire page fades in (opacity 0→1, 0.4s)
- Scanline overlay: fixed pseudo-element, repeating-linear-gradient with 0.015 opacity
- CSS grid background: 60×60px dot grid, rgba(0,229,160,0.03)
- Blinking cursor keyframe (@keyframes blink: 0%,100% opacity:1 / 50% opacity:0 — 1s step-end)
- Blinking dot keyframe (@keyframes pulse: scale + opacity pulse, 2s infinite)
- Scroll-triggered sections: use Framer Motion's useInView + variants
  variants = { hidden: { opacity:0, y:30 }, visible: { opacity:1, y:0, transition: { duration:0.6 } } }

=======================
FRAMER MOTION USAGE SUMMARY
=======================
- Navbar: initial={{ opacity:0, y:-20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
- Hero name letters: motion.span with staggerChildren 0.04s, each letter y:40→0
- Hero contact pills: staggerChildren 0.05s, fadeUp
- Section wrappers: useInView({ once:true }), animate hidden→visible on enter
- Project card: whileHover={{ y:-4, boxShadow:"0 0 32px rgba(0,229,160,0.15)" }}
- Skill tags: whileHover={{ scale:1.08 }}
- CTA Buttons: whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}
- Terminal block: AnimatePresence + typewriter effect via custom hook

=======================
FILE STRUCTURE
=======================
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Contact.jsx
    Footer.jsx
  hooks/
    useTypewriter.js    ← custom hook for typing animation
    useInViewAnimation.js ← wraps framer-motion useInView for reuse
  styles/
    global.css          ← CSS variables, reset, keyframes, scrollbar styling
  App.jsx
  main.jsx
index.html              ← Google Fonts links here

=======================
EXTRA DETAILS
=======================
- Custom scrollbar: thin, accent color thumb (--accent), dark track
- ::selection background: rgba(0,229,160,0.25)
- All sections max-width: 900px, centered, padding: 5rem 2rem
- Responsive: mobile nav collapses (hamburger optional), skills grid 1-col on <600px
- No TypeScript required, plain JSX is fine
- package.json scripts: dev, build, preview