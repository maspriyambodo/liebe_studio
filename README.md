# Photography Portfolio Website

A high-conversion photography portfolio website built with React, TypeScript, and Tailwind CSS. Features on-location photography services for personal clients, UMKM, and corporate clients.

## 🚀 Features

- **Modern Tech Stack**: React 19, TypeScript, Vite, Tailwind CSS
- **SEO Optimized**: Dynamic meta tags, structured data, sitemap, robots.txt
- **Performance Focused**: Lazy loading, code splitting, optimized images
- **Responsive Design**: Mobile-first approach
- **Lead Generation**: WhatsApp integration, contact forms
- **Portfolio Management**: Category-based filtering, detailed project pages

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, React Router v6
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **SEO**: react-helmet-async, structured data
- **Icons**: Heroicons (via Tailwind)

## 📁 Project Structure

```
src/
├── app/
│   ├── router.tsx          # Route configuration
│   ├── layout.tsx          # Main layout component
│   └── providers.tsx       # App providers
├── pages/
│   ├── home/               # Home page
│   ├── services/           # Services page
│   ├── portfolio/          # Portfolio listing
│   ├── portfolio-detail/   # Individual portfolio item
│   ├── about/              # About page
│   └── contact/            # Contact page
├── components/
│   ├── ui/                 # Reusable UI components
│   └── shared/             # Shared components
├── seo/                    # SEO utilities
│   ├── Seo.tsx            # SEO component
│   ├── jsonld.ts          # Structured data
│   └── sitemap.ts         # Sitemap utilities
├── data/
│   └── portfolio.ts       # Portfolio data
└── assets/                # Static assets
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd photography-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your business information
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```env
VITE_BUSINESS_NAME=Your Business Name
VITE_BUSINESS_PHONE=+6281234567890
VITE_BUSINESS_EMAIL=hello@yourdomain.com
VITE_BUSINESS_INSTAGRAM=@yourhandle
VITE_BUSINESS_ADDRESS=Your City, Country
VITE_SITE_URL=https://yourdomain.com
```

### SEO Setup

- Update the site URL in `src/seo/Seo.tsx`
- Modify structured data in `src/seo/jsonld.ts`
- Update sitemap.xml and robots.txt in the public folder

## 📱 Pages

- **Home**: Hero section, services overview, CTA
- **Services**: Detailed service offerings with pricing
- **Portfolio**: Filterable portfolio gallery
- **Portfolio Detail**: Individual project pages with story
- **About**: Photographer bio and services
- **Contact**: Contact form and WhatsApp integration

## 🎨 Customization

### Styling
- Modify Tailwind config in `tailwind.config.js`
- Update global styles in `src/index.css`

### Content
- Update portfolio data in `src/data/portfolio.ts`
- Modify business information in `.env`
- Customize page content in respective page components

## 📈 SEO Features

- Dynamic meta titles and descriptions
- Open Graph and Twitter Card support
- Structured data (LocalBusiness, Service, ImageObject)
- Breadcrumb navigation
- Sitemap and robots.txt
- Canonical URLs

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Upload dist/ contents to your web server
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or support, contact us at hello@yourdomain.com or via WhatsApp.