# Photography Section Setup

## Adding Your Photos

1. **Place your photos** in `assets/images/photography/`
   - Name them however you like (e.g., `photo1.jpg`, `fuji-001.jpg`, etc.)
   - Recommended: Use JPG format for photos, optimize file sizes for web
   - Aim for 20ish photos as mentioned

2. **Update `src/main.js`** with your photo paths:

```javascript
const photographyPhotos = [
  { image: '/assets/images/photography/photo1.jpg', caption: 'Optional caption text' },
  { image: '/assets/images/photography/photo2.jpg', caption: 'Another photo description' },
  { image: '/assets/images/photography/photo3.jpg' }, // No caption needed
  // Add all your photos here...
];
```

## Photo Gallery Features

- **Grid Layout**: Photos display in a responsive grid
- **Lightbox**: Click any photo to view it full-size in a lightbox
- **Navigation**: Use arrow keys or on-screen buttons to navigate between photos
- **Keyboard Controls**: 
  - `Escape` to close
  - `←` `→` arrow keys to navigate
- **Smooth Animations**: Photos fade in as you scroll
- **Hover Effects**: Photos scale slightly on hover

## Tips

- **Optimize Images**: Compress photos before adding (use tools like TinyPNG, ImageOptim, or Squoosh)
- **Aspect Ratios**: The grid handles different aspect ratios gracefully
- **Captions**: Optional but recommended - adds context to your photos
- **File Naming**: Use descriptive names to make it easier to manage

## Example Photo Array

```javascript
const photographyPhotos = [
  { image: '/assets/images/photography/street-001.jpg', caption: 'Street photography in downtown' },
  { image: '/assets/images/photography/nature-002.jpg', caption: 'Mountain landscape' },
  { image: '/assets/images/photography/portrait-003.jpg', caption: 'Portrait session' },
  // ... add 17 more photos
];
```
