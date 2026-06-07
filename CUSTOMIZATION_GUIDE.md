# 🎨 Portfolio Customization Quick Reference

## 🔄 Quick Updates Checklist

### Personal Information (High Priority)
- [ ] Replace all instances of `Ishimwe Marie Joyeuse` with your name
- [ ] Update email: `ishimwemariej@gmail.com` → your email
- [ ] Update phone: `+250789123456` → your phone
- [ ] Update GitHub URL: `https://github.com/IshiweMarie` → your GitHub
- [ ] Update LinkedIn URL: `https://linkedin.com/in/ishimwe-marie-joyeuse` → your profile

### Bio & Headlines
**Location in HTML:** Lines 30-40
```html
<!-- Current -->
<h1 class="hero-name">Ishimwe Marie <span>Joyeuse</span></h1>
<div class="hero-typewriter"><span id="typewriter"></span></div>
<p class="hero-intro">A Software Engineering student passionate...</p>

<!-- Update typewriter phrases in script.js -->
const phrases = [
  'Your New Phrase',
  'Your Title',
  'Your Role'
];
```

### Projects Section
**Location in HTML:** Lines 200-310

Each project needs:
1. Project card (clickable)
2. Modal with details

```html
<!-- Project Card Template -->
<div class="project-card reveal" onclick="openModal('modal1')">
  <div class="project-card-top">
    <div class="project-icon"><i class="fas fa-ICON"></i></div>
    <div class="project-links" onclick="event.stopPropagation()">
      <a href="GITHUB_LINK" target="_blank"><i class="fab fa-github"></i></a>
      <a href="LIVE_DEMO_LINK" target="_blank"><i class="fas fa-external-link-alt"></i></a>
    </div>
  </div>
  <h3>Project Name</h3>
  <p>Project description (1-2 sentences)</p>
  <div class="project-tech">
    <span>Technology1</span>
    <span>Technology2</span>
    <span>Technology3</span>
  </div>
</div>
```

### Skills Section
**Location in HTML:** Lines 120-170

To add a new skill:
1. Find the correct tab content (e.g., `tab-languages`)
2. Add: `<div class="skill-chip"><i class="fab fa-icon"></i> Skill Name</div>`

**Common Icons:**
- `fab fa-python` - Python
- `fab fa-java` - Java
- `fab fa-js` - JavaScript
- `fab fa-php` - PHP
- `fab fa-react` - React
- `fas fa-database` - Database
- `fas fa-code` - Generic Code

### Experience/Timeline
**Location in HTML:** Lines 171-195

Template for adding experience:
```html
<div class="timeline-item reveal">
  <div class="timeline-dot"></div>
  <div class="timeline-card">
    <div class="timeline-header">
      <div>
        <h3>Your Title</h3>
        <p class="timeline-org"><i class="fas fa-building"></i> Company Name</p>
      </div>
      <span class="timeline-date"><i class="fas fa-calendar"></i> Start – End</span>
    </div>
    <ul class="timeline-duties">
      <li>Responsibility 1</li>
      <li>Responsibility 2</li>
      <li>Responsibility 3</li>
    </ul>
    <div class="timeline-tags">
      <span>Tag1</span><span>Tag2</span><span>Tag3</span>
    </div>
  </div>
</div>
```

### Certifications & Achievements
**Location in HTML:** Lines 330-360

Add certification card:
```html
<div class="cert-card reveal">
  <div class="cert-icon"><i class="fas fa-icon"></i></div>
  <h3>Certification Name</h3>
  <p>Brief description</p>
  <span class="cert-badge">Year or Status</span>
</div>
```

Add achievement:
```html
<div class="achievement-item reveal">
  <div class="ach-icon"><i class="fas fa-award"></i></div>
  <p>Achievement description</p>
</div>
```

## 🎨 Color Customization

**Location in CSS:** Lines 1-20 in `style.css`

```css
:root {
  --bg: #0a0a0f;              /* Dark background */
  --bg2: #0f0f1a;             /* Secondary dark bg */
  --bg3: #13131f;             /* Tertiary dark bg */
  --primary: #6c63ff;         /* Main color (buttons, accents) */
  --primary-light: #8b85ff;   /* Lighter shade of primary */
  --secondary: #ff6584;       /* Secondary color (accents) */
  --accent: #43e8d8;          /* Accent color (highlights) */
  --text: #e8e8f0;            /* Main text color */
  --text-muted: #8888aa;      /* Muted text color */
}
```

### Color Palette Suggestions

**Modern Blue:**
```css
--primary: #3b82f6;
--secondary: #8b5cf6;
--accent: #06b6d4;
```

**Tech Orange:**
```css
--primary: #f97316;
--secondary: #d946ef;
--accent: #10b981;
```

**Professional Purple:**
```css
--primary: #7c3aed;
--secondary: #db2777;
--accent: #0891b2;
```

## 📸 Adding Profile Picture

1. **Prepare your image:**
   - Dimensions: Square (e.g., 500×500px)
   - Format: JPG or PNG
   - File size: <500KB

2. **Place in folder:**
   - Save as `profile.jpg` in the same folder as `index.html`

3. **If image doesn't show:**
   - Check the `onerror` handler shows a fallback icon
   - Verify file path is correct

## 📄 Adding CV/Resume

1. **Prepare your PDF:**
   - Save as `cv.pdf` in the portfolio folder

2. **The download button** (line ~43) will automatically link to it:
   ```html
   <a href="cv.pdf" download class="btn btn-primary">
     <i class="fas fa-download"></i> Download CV
   </a>
   ```

## 🔗 Social Media Links - Where to Find URLs

| Platform | URL Format | Example |
|----------|-----------|---------|
| GitHub | `https://github.com/USERNAME` | https://github.com/IshiweMarie |
| LinkedIn | `https://linkedin.com/in/PROFILE` | https://linkedin.com/in/ishimwe-marie |
| Email | `mailto:EMAIL@DOMAIN.COM` | mailto:ishimwemariej@gmail.com |
| Twitter | `https://twitter.com/HANDLE` | https://twitter.com/myhandle |
| Portfolio | Your deployed site URL | - |

## 📱 Font Awesome Icons Reference

Common icons for your portfolio:

**Development:**
- `fab fa-github` - GitHub
- `fab fa-linkedin` - LinkedIn
- `fab fa-twitter` - Twitter
- `fab fa-python` - Python
- `fab fa-java` - Java
- `fab fa-html5` - HTML
- `fab fa-css3-alt` - CSS
- `fab fa-js` - JavaScript
- `fab fa-react` - React
- `fab fa-node-js` - Node.js
- `fab fa-php` - PHP
- `fab fa-database` - Database

**Generic:**
- `fas fa-envelope` - Email
- `fas fa-phone` - Phone
- `fas fa-map-marker-alt` - Location
- `fas fa-award` - Award
- `fas fa-trophy` - Trophy
- `fas fa-code` - Code
- `fas fa-rocket` - Rocket
- `fas fa-star` - Star

Find more: https://fontawesome.com/icons

## 🎬 JavaScript Customization

### Change Typewriter Phrases
**Location:** `script.js`, lines 1-5
```javascript
const phrases = [
  'Your Title 1',
  'Your Title 2',
  'Your Title 3',
  'Your Title 4'
];
```

### Modify Animation Speed
**In `style.css`:** Change `--transition` value
```css
--transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
/* Change 0.3s to 0.5s for slower, 0.1s for faster */
```

## ✅ Testing Checklist

Before deploying:
- [ ] All links work (no 404 errors)
- [ ] Images load correctly
- [ ] Mobile responsive (test on different screen sizes)
- [ ] Typewriter effect works
- [ ] Navbar scrolls correctly
- [ ] Hamburger menu works on mobile
- [ ] Project modals open/close properly
- [ ] Contact form works
- [ ] Smooth scrolling works
- [ ] Animations are smooth
- [ ] No console errors (F12 → Console)

## 🚀 Deployment Checklist

Before deploying:
- [ ] Updated all personal information
- [ ] Added profile picture
- [ ] Added CV file
- [ ] Updated all project links
- [ ] Tested all forms
- [ ] Mobile responsive check
- [ ] Fixed broken links
- [ ] Updated social media URLs

## 📊 SEO Optimization

**Update in HTML (head section):**
```html
<meta name="description" content="Your description - max 160 chars">
<meta name="keywords" content="Your keywords">
<title>Your Name | Software Engineer</title>
```

## 🆘 Common Issues & Fixes

### Issue: Images not loading
**Solution:** Ensure files are in the same folder as HTML and filenames match exactly

### Issue: Typewriter effect is too fast/slow
**Solution:** Edit timing in `script.js`:
```javascript
setTimeout(typeWriterEffect, isDeleting ? 50 : 100);
// Change 50 and 100 to adjust speed
```

### Issue: Mobile menu not working
**Solution:** Check hamburger button and nav-links classes match in HTML and CSS

### Issue: Modal not opening
**Solution:** Ensure modal ID in `onclick` matches the modal's `id` attribute

---

**Happy Customizing! 🎉**
