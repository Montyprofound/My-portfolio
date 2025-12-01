# Professional Portfolio - Cybersecurity Engineer & Laravel Developer

A modern, responsive portfolio website showcasing expertise in both cybersecurity and full-stack Laravel development. Built with Next.js 16 and styled with Tailwind CSS.

## 🚀 Features

- **Dual Expertise Showcase**: Highlights both cybersecurity and web development skills
- **Modern Design**: Clean, professional interface with dark/light mode toggle
- **Responsive Layout**: Optimized for all devices (mobile, tablet, desktop)
- **Interactive Components**: Smooth animations and hover effects
- **Contact Form**: Functional contact form with validation and API integration
- **Performance Optimized**: Built with Next.js for optimal loading speeds
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Accessibility**: WCAG compliant design principles

## 🛠 Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Icons**: Emoji-based icons for universal compatibility
- **Deployment**: Vercel-ready configuration

## 📋 Sections

1. **Hero Section**: Compelling introduction with dual-role positioning
2. **About Me**: Professional narrative and skills showcase
3. **Projects**: Featured work in security tools, full-stack apps, DevOps, and open source
4. **Certifications**: Professional credentials and education
5. **Blog/Articles**: Technical writing and thought leadership
6. **Contact**: Functional contact form with validation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd techfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

- `app/layout.tsx`: Meta tags and SEO information
- `app/page.tsx`: Skills, projects, certifications, and blog posts
- `components/`: Modify component props and styling as needed

### Styling

- `app/globals.css`: Global styles and custom CSS
- Tailwind classes throughout components for responsive design
- Color scheme can be modified in the CSS custom properties

### Content Structure

```typescript
// Example project structure
const projects = [
  {
    title: 'Your Project Name',
    category: 'Security Tool | Full-Stack Application | DevOps/Security | Open Source',
    description: 'Brief project description',
    tech: ['Technology', 'Stack', 'Used'],
    demo: 'https://demo-link.com',
    github: 'https://github.com/username/repo'
  }
];
```

## 📧 Contact Form Setup

The contact form includes:
- Client-side validation
- API endpoint at `/api/contact`
- Error handling and success states

To integrate with email services:
1. Update `app/api/contact/route.ts`
2. Add environment variables for email service credentials
3. Integrate with services like SendGrid, Mailgun, or Resend

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Other Platforms

- **Netlify**: Add `npm run build` as build command
- **AWS Amplify**: Configure build settings for Next.js
- **Docker**: Use the included Next.js Docker configuration

## 🔧 Environment Variables

Create a `.env.local` file for sensitive configuration:

```env
# Email Service Configuration
EMAIL_SERVICE_API_KEY=your_api_key
EMAIL_FROM=your_email@domain.com
EMAIL_TO=contact@yourdomain.com

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## 📱 Mobile Optimization

- Responsive navigation with mobile menu
- Touch-friendly interactive elements
- Optimized typography and spacing
- Fast loading on mobile networks

## 🔒 Security Features

- Input validation and sanitization
- CSRF protection
- Secure headers configuration
- Rate limiting (can be added)

## 📈 Performance

- Next.js automatic code splitting
- Image optimization
- CSS optimization with Tailwind
- Minimal JavaScript bundle size

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).