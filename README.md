# Portofolio Theofilius

A modern, production-ready portfolio website for Theofilius - Data & Business Analyst specializing in SQL & BigQuery, Python Automation, Gmail API Integration, WhatsApp Cloud API, PRD & System Documentation, and Business Process Optimization.

## 🚀 Live Demo

**https://portofolio-theofilius.vercel.app**

## ✨ Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Dark Mode Design**: Clean, professional dark theme with subtle gradients
- **Responsive Layout**: Mobile-first design that works on all devices
- **Smooth Animations**: Subtle scroll-triggered animations and hover effects
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Production Ready**: Optimized build, performance, and accessibility

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📁 Project Structure

```
portofolio-theofilius/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page with all sections
├── components/
│   ├── Hero.tsx             # Hero section with value proposition
│   ├── About.tsx            # Professional bio section
│   ├── ImpactCards.tsx      # Core competencies showcase
│   ├── Projects.tsx         # 4 real case studies
│   ├── SkillsGrid.tsx       # Technical skills with progress bars
│   ├── ExperienceTimeline.tsx # Work experience timeline
│   ├── ContactForm.tsx      # Contact form (UI only)
│   └── Footer.tsx           # Minimal footer
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.js           # Next.js configuration
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Git installed

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/lilbuu-glitch/portofolio-theofilius.git
   cd portofolio-theofilius
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Your site will be live at**
   - `https://portofilio-theofilius.vercel.app`

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `.next` folder** to your hosting provider

## 🎨 Customization

### Updating Personal Information

Edit the following files to customize your portfolio:

- **Hero Section**: `components/Hero.tsx`
- **About Section**: `components/About.tsx`
- **Projects**: `components/Projects.tsx`
- **Skills**: `components/SkillsGrid.tsx`
- **Experience**: `components/ExperienceTimeline.tsx`
- **Contact**: `components/ContactForm.tsx`

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      background: '#0a0a0a',
      surface: '#1a1a1a',
      primary: '#6366f1',
      // ... other colors
    }
  }
}
```

### Adding New Sections

1. Create a new component in `components/`
2. Import and add it to `app/page.tsx`
3. Add navigation if needed

## 📱 Sections Overview

1. **Hero**: Strong value proposition with key metrics
2. **About**: Professional background and achievements
3. **Impact Cards**: Core competencies (Automation, API, SQL, PRD)
4. **Projects**: 4 detailed case studies with metrics
5. **Skills Grid**: Technical skills with progress indicators
6. **Experience Timeline**: Work history with achievements
7. **Contact Form**: Contact information and form (UI only)
8. **Footer**: Minimal footer with social links

## 🎯 Performance Features

- **Optimized Images**: Next.js Image component
- **Lazy Loading**: Components load on scroll
- **Minimal Bundle**: Only essential dependencies
- **CSS Optimization**: Tailwind CSS purging in production
- **SEO Ready**: Meta tags and structured data

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

- **Portfolio**: https://portofolio-theofilius.vercel.app
- **GitHub**: https://github.com/lilbuu-glitch
- **Email**: theofilius@example.com

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
