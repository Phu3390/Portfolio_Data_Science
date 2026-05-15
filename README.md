# Portfolio Data Science - Phu Tran

A stunning single-page portfolio website built with React + Vite. Dark terminal aesthetic meets data visualization with smooth animations and responsive design.

## 🎨 Features

- **Responsive Design**: Mobile-first approach with breakpoints for all devices
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Dark Terminal Theme**: Hacker-chic design with neon accents (green, cyan, purple)
- **No UI Libraries**: Pure CSS with CSS Modules for styling
- **Performance Optimized**: Built with Vite for lightning-fast development and production builds

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Animations**: Framer Motion
- **Icons**: React Icons (Feather & Simple Icons sets)
- **Styling**: CSS Modules + CSS Variables
- **Fonts**: JetBrains Mono & DM Sans (Google Fonts)

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.module.css
│   ├── Hero.jsx
│   ├── Hero.module.css
│   ├── About.jsx
│   ├── About.module.css
│   ├── Skills.jsx
│   ├── Skills.module.css
│   ├── Projects.jsx
│   ├── Projects.module.css
│   ├── Contact.jsx
│   ├── Contact.module.css
│   ├── Footer.jsx
│   └── Footer.module.css
├── hooks/
│   ├── useTypewriter.js      (Typing animation)
│   └── useInViewAnimation.js (Scroll animations)
├── styles/
│   └── global.css            (Design tokens, keyframes, base styles)
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to project directory:
```bash
cd Portfolio_Data_Science
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎯 Sections

1. **Hero**: Eye-catching introduction with animated name, status badge, and CTA buttons
2. **About**: Education background with typing animation terminal effect
3. **Skills**: Technical skills organized by category (Languages, Databases, Frameworks, Tools)
4. **Projects**: Featured project showcase with highlights and tech stack
5. **Contact**: Contact information and CTAs
6. **Footer**: Copyright and build info

## 🎨 Design System

### Color Variables (CSS)
- `--bg`: Main background (#060b14)
- `--bg2`: Secondary background (#0d1525)
- `--bg3`: Tertiary background (#111c30)
- `--card`: Card background (#0f1e35)
- `--border`: Border color (#1e3a5f)
- `--accent`: Primary accent - Neon Green (#00e5a0)
- `--accent2`: Secondary accent - Cyan (#00b4d8)
- `--accent3`: Tertiary accent - Purple (#7c3aed)
- `--text`: Main text (#e2e8f0)
- `--muted`: Muted text (#64748b)

### Typography
- **Headings**: JetBrains Mono (700)
- **Body**: DM Sans (300-600)

## 🎬 Animation Effects

- **Letter Stagger**: Name letters animate in sequentially
- **Fade Up**: Sections fade in as they enter viewport
- **Typing**: Terminal blocks have typing effect
- **Hover Effects**: Buttons and cards scale on hover
- **Scroll Triggered**: Content animates on scroll using Framer Motion

## 📱 Responsive Breakpoints

- Desktop: Full layout
- Tablet (≤768px): Adjusted spacing and font sizes
- Mobile (≤600px): Single column layout, larger touch targets

## 🔧 Customization

### Update Personal Info
Edit the data in each component:
- Hero.jsx: Name, role, contact info
- About.jsx: Education details
- Skills.jsx: Skill categories
- Projects.jsx: Project information
- Contact.jsx: Contact methods

### Modify Colors
Update CSS variables in `src/styles/global.css`:
```css
:root {
  --accent: #your-color;
  /* other variables */
}
```

### Add More Projects
Duplicate the project card structure in Projects.jsx and update the data.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created for Phu Tran - Data Science Portfolio

---

**Happy coding!** 🚀
