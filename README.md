# Shashwat Saket Bhatt - Portfolio Website

A modern, clean portfolio website built with pure HTML, CSS, and JavaScript. Features a dark theme with electric blue accents, smooth animations, and responsive design.

## 🌟 Features

- **Modern Design**: Linear.app / Vercel.com inspired aesthetic
- **Dark Theme**: Professional dark mode with electric blue accents
- **Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: CSS-only animations with scroll reveals
- **Performance Optimized**: Lightweight and fast loading
- **Accessibility**: Semantic HTML and keyboard navigation
- **SEO Ready**: Open Graph meta tags and semantic structure

## 🚀 Quick Start

### Local Development

1. **Clone or download** the portfolio files to your local machine
2. **Open** `index.html` in your web browser
3. **That's it!** No build process required

### Live Server (Recommended for Development)

```bash
# If you have Python 3 installed
python -m http.server 8000

# If you have Node.js installed
npx serve .

# If you have PHP installed
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── styles.css          # All styles and responsive design
├── script.js           # JavaScript for animations and interactions
└── README.md           # This file
```

## 🌐 Deployment Options

### 1. Netlify (Recommended - Free)

1. **Drag & Drop**: Go to [netlify.com](https://netlify.com) and drag the portfolio folder to the deploy area
2. **Git Integration** (Optional):
   ```bash
   # Initialize git repository
   git init
   git add .
   git commit -m "Initial portfolio commit"
   
   # Push to GitHub, then connect to Netlify
   ```
3. **Custom Domain**: Add your domain `shashwatbhatt.com` in Netlify settings

### 2. Vercel (Free)

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```
2. **Deploy**:
   ```bash
   vercel
   ```
3. **Custom Domain**: Add domain in Vercel dashboard

### 3. GitHub Pages (Free)

1. **Create GitHub repository** named `shashwatbhatt.github.io`
2. **Upload files** to the repository
3. **Enable Pages** in repository settings
4. **Custom Domain**: Add `CNAME` file with `shashwatbhatt.com`

### 4. Traditional Web Hosting

Upload all files to your web hosting service's public folder (usually `public_html` or `www`).

## 🎨 Customization

### Colors

The main colors are defined in CSS custom properties. To change the theme:

```css
/* In styles.css, update these values */
:root {
  --bg-primary: #0a0a0a;        /* Main background */
  --bg-secondary: #111111;      /* Secondary background */
  --text-primary: #e4e4e7;      /* Main text */
  --text-secondary: #a1a1aa;    /* Secondary text */
  --accent: #00d4ff;            /* Electric blue accent */
}
```

### Content

Update content directly in `index.html`:
- **Hero section**: Name, title, tagline
- **About**: Professional summary
- **Experience**: Add/remove timeline items
- **Skills**: Update skill tags
- **Contact**: Update contact information

### Animations

Animations are controlled in `script.js`. Key classes:
- `reveal`: Elements that fade in on scroll
- `timeline-item`: Timeline animations
- `skill-tag`: Hover effects

## 🔧 Performance Tips

### Image Optimization
- Use WebP format for images
- Compress images before uploading
- Add lazy loading: `loading="lazy"`

### Caching
Add these headers to your hosting service:
```
Cache-Control: max-age=31536000 # 1 year for static assets
```

### CDN
Consider using a CDN for better global performance:
- Cloudflare (free tier available)
- AWS CloudFront
- Netlify CDN (automatic)

## 📱 Browser Support

- ✅ Chrome (last 2 versions)
- ✅ Firefox (last 2 versions)  
- ✅ Safari (last 2 versions)
- ✅ Edge (last 2 versions)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Development

### Adding New Sections

1. **HTML**: Add section with unique ID
2. **CSS**: Add styles following existing patterns
3. **JS**: Add to navigation and scroll reveal if needed

### Custom Animations

Add new animations in CSS:
```css
@keyframes yourAnimation {
  from { /* start state */ }
  to { /* end state */ }
}

.your-element {
  animation: yourAnimation 1s ease-out;
}
```

## 🔍 SEO Optimization

The site includes:
- ✅ Semantic HTML structure
- ✅ Meta descriptions
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ Structured data ready

### Google Search Console

1. Add property for `shashwatbhatt.com`
2. Verify ownership
3. Submit sitemap (optional for single page)

## 📊 Analytics (Optional)

Add Google Analytics or other analytics:

```html
<!-- Add before closing </head> tag -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🐛 Troubleshooting

### Common Issues

1. **Fonts not loading**: Check internet connection, fonts load from system
2. **Animations not smooth**: Reduce motion in browser settings affects CSS animations
3. **Mobile layout issues**: Test on actual devices, not just browser dev tools

### Browser Console

Open browser dev tools (F12) and check console for any JavaScript errors.

## 📄 License

This portfolio template is free to use and modify. Attribution appreciated but not required.

## 🤝 Contributing

Found a bug or want to suggest improvements? Feel free to:
1. Report issues
2. Suggest enhancements
3. Submit improvements

---

**Built with ❤️ using pure HTML, CSS, and JavaScript**

No frameworks, no dependencies, just clean modern web technologies.