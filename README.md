# Design Consulting Partner — Marketing Website

A polished, production-ready marketing website for a strategic design consulting business. Built with editorial luxury aesthetics inspired by high-end design journals and consultancy monographs.

## 🎨 Design Philosophy

**Editorial Luxury** — Refined serif typography, generous whitespace, asymmetric layouts, and a restrained color palette that communicates authority without shouting. The design itself demonstrates design thinking.

### Design System

- **Typography**: Cormorant Garamond (headings) + Inter (body)
- **Color Palette**: Warm neutrals with cognac brown and soft gold accents
- **Layout**: Asymmetric, editorial-style sections with generous spacing
- **Animation**: Subtle scroll-triggered fade-up reveals

### Color Tokens

```
Primary:     #1A1A1A  (near-black)
Secondary:   #8B7355  (cognac brown)
Accent:      #C9A876  (soft gold)
Background:  #FDFCFA  (warm off-white)
Surface:     #F5F2ED  (cream)
Text:        #2D2D2D  (body text)
Text-muted:  #6B6B6B  (secondary text)
Border:      #E8E3DC  (dividers)
```

## 🚀 Features

- ⚡️ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with hooks
- 🔷 **TypeScript** - Full type safety
- 🎨 **Tailwind CSS** - Utility-first styling with custom design tokens
- 📱 **Fully Responsive** - Mobile-first design with elegant breakpoints
- ♿️ **Accessible** - WCAG AA compliant, semantic HTML, keyboard navigation
- 🎭 **Animated** - Scroll-triggered reveals with IntersectionObserver
- 🎯 **SEO Optimized** - Meta tags, semantic structure

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Sticky navigation with mobile menu
│   ├── HeroSection.tsx     # Hero with animated headline
│   ├── SelectedWork.tsx    # Portfolio grid with 6 projects
│   ├── Services.tsx        # Three service offerings
│   ├── Approach.tsx        # Philosophy statements
│   ├── Contact.tsx         # Contact methods
│   └── Footer.tsx          # Site footer
├── lib/
│   └── siteContent.ts      # All copy and data (typed)
├── App.tsx                 # Main composition
├── main.tsx                # Entry point
└── index.css               # Global styles + design tokens
```

## 🎯 Site Sections

1. **Hero** - Editorial-style headline with dual CTAs
2. **Selected Work** - 2-column portfolio grid with 6 case studies
3. **Services** - 3-column services breakdown
4. **Approach** - Philosophy cards explaining working methodology
5. **Contact** - Multiple contact methods with prominent CTA
6. **Footer** - Navigation links and copyright

## 🎨 Customization

All site content is centralized in `src/lib/siteContent.ts`. Update this file to:

- Change copy and messaging
- Add/remove portfolio projects
- Modify service offerings
- Update contact information
- Adjust navigation items

Design tokens are defined in:
- `src/index.css` (CSS custom properties)
- `tailwind.config.js` (Tailwind theme)

## 🔧 Technical Highlights

- **No UI library dependencies** - Pure Tailwind + lucide-react icons
- **TypeScript strict mode** - Full type safety throughout
- **Mobile-first responsive** - Breakpoints: sm (640px), md (768px), lg (1024px)
- **Performance optimized** - Minimal dependencies, optimized images
- **Smooth anchor scrolling** - Native scroll-behavior with offset for sticky header
- **Intersection Observer animations** - Performant scroll reveals
- **Accessible focus states** - Visible keyboard navigation

## 🎭 Animation Details

- **Hero**: Staggered fade-in on page load (overline → headline → subtext → CTAs)
- **Sections**: Fade-up on scroll with IntersectionObserver (threshold: 0.1)
- **Cards**: Stagger animation by 80ms per card
- **Hover states**: Scale + shadow transitions on interactive elements

## 📱 Responsive Breakpoints

- **Mobile** (<768px): Single column, hamburger menu, stacked content
- **Tablet** (768px-1023px): 2-column grids, expanded navigation
- **Desktop** (1024px+): Full layout, 3-column grids where applicable

## ♿️ Accessibility

- Semantic HTML5 elements (header, nav, main, section, footer)
- ARIA labels on icon-only buttons
- Keyboard navigation support
- Focus-visible states
- AA contrast ratios (Text: 13.5:1, Muted: 7:1)
- Descriptive alt text on all images

## 🚢 Deployment

This site is optimized for Vercel deployment:

1. Connect repository to Vercel
2. Build command: `npm run build`
3. Output directory: `dist`
4. No environment variables needed

## 📄 License

MIT License - feel free to use this template for your projects.

---

**Built with craft** 🎨
