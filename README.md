# Personal Website - Alisa Gagina

A modern personal website showcasing development work, sewing projects, and photography. Built with Vite, Vanilla JavaScript, and GSAP animations.

## Features

- 🎨 **GSAP Animations**: Scroll-triggered animations, custom cursor, morphing SVG loading screen
- ♿ **Accessibility**: Full reduced motion support
- 📱 **Responsive Design**: Works beautifully on all devices
- 🎯 **Custom Cursor**: Interactive cursor with hover effects
- 📸 **Photo Gallery**: Beautiful lightbox gallery for photography showcase
- 🎭 **Smooth Animations**: Parallax effects and scroll reveals

## Tech Stack

- **Vite** - Build tool and dev server
- **GSAP** - Animation library with ScrollTrigger
- **Vanilla JavaScript** - No framework overhead
- **GitHub Pages** - Static hosting

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal_site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for GitHub Pages deployment.

## Project Structure

```
personal_site/
├── src/
│   ├── components/      # React-like components (classes)
│   ├── styles/         # CSS files
│   ├── utils/          # Utility functions
│   └── main.js         # Entry point
├── assets/
│   └── images/          # Image assets (developer, sewing, photography)
├── public/              # Static assets
└── dist/                # Build output (for GitHub Pages)
```

## Configuration

### Adding Your Content

1. **Developer Section**: Update `src/main.js` with your LinkedIn profile info and add your photo to `assets/images/developer/profile.jpg`

2. **Sewing Projects**: 
   - Add images to `assets/images/sewing/`
   - Update the `sewingProjects` array in `src/main.js`:
   ```javascript
   const sewingProjects = [
     { image: '/assets/images/sewing/project1.png', title: 'Project 1' },
     { image: '/assets/images/sewing/project2.png', title: 'Project 2' },
   ];
   ```

3. **Photography**: 
   - Add your photos (20ish) to `assets/images/photography/`
   - Update the `photographyPhotos` array in `src/main.js`:
   ```javascript
   const photographyPhotos = [
     { image: '/assets/images/photography/photo1.jpg', caption: 'Optional caption' },
     { image: '/assets/images/photography/photo2.jpg', caption: 'Another photo' },
     // Add all your photos here
   ];
   ```
   - Photos will display in a beautiful grid with lightbox functionality (click to view full size)

### Custom Domain (GitHub Pages)

1. The `public/CNAME` file is already configured for `alisagagina.ca`
2. In your GitHub repository settings:
   - Go to Pages settings
   - Set custom domain to `alisagagina.ca`
   - GitHub will verify the domain
3. Update your DNS records as per GitHub's instructions

## Deployment to GitHub Pages

### Option 1: Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Copy the contents of `dist/` to your GitHub Pages repository
3. Commit and push

### Option 2: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Design Inspiration

- **Colors & Background**: Inspired by [cortiz.dev](https://www.cortiz.dev/)
- **Effects & Images**: Inspired by Vogue article layouts

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers
- Graceful degradation for older browsers

## License

Personal project - All rights reserved

## Notes

- Images should be optimized before adding to `assets/images/`
- Use PNG with transparent backgrounds as specified
- The site respects `prefers-reduced-motion` for accessibility
- Custom cursor is automatically disabled on touch devices
