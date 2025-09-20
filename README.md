# Aryan Kumar - Academic Resources Hub

A comprehensive academic resource website for BCA and IT Honours students at Ranchi University. This platform provides semester-wise study materials, notes, syllabus, and previous year question papers.

## 🚀 Features

- **Modern UI/UX**: Black and green gradient theme with smooth animations
- **Responsive Design**: Works seamlessly on all devices
- **Program Sections**: Dedicated sections for BCA and IT Honours programs
- **Semester-wise Organization**: Easy navigation through 6 semesters
- **Resource Management**: Notes, PDFs, and PYQs for each subject
- **Personal Portfolio**: Showcases projects, skills, and experience
- **Contact Form**: Easy way to reach out for collaborations
- **Dark/Light Mode**: Toggle between themes
- **Print Functionality**: Print any section for offline reference
- **SEO Optimized**: Better search engine visibility

## 📚 Academic Programs

### BCA Honours
- 3-year program with 6 semesters
- 14 core courses covering programming, databases, networking, and more
- Subjects include:
  - Programming Fundamentals (C/C++)
  - Computer System Architecture
  - Java Programming
  - Data Structures
  - Operating Systems
  - Computer Networks
  - Software Engineering
  - Database Management Systems
  - Internet Technologies
  - Theory of Computation
  - Artificial Intelligence
  - Computer Graphics

### IT Honours
- 3-year program with 6 semesters
- 14 core courses focusing on information technology
- Subjects include:
  - Programming Fundamentals (C/C++)
  - Computer System Architecture
  - Data Structures
  - Discrete Structures
  - Java Programming
  - Operating Systems
  - Computer Networks
  - Theory of Computation
  - Visual Basic .NET
  - Database Management Systems
  - Software Engineering
  - Internet Technologies
  - Artificial Intelligence & Android Programming

## 🛠️ Technologies Used

- **HTML5**: Semantic markup for better accessibility
- **CSS3**: Modern styling with animations and transitions
- **JavaScript ES6+**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icon library for better visual appeal
- **Google Fonts**: Orbitron and Inter for typography

## 📁 Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # Stylesheet with theme and animations
├── script.js           # JavaScript functionality
├── netlify.toml        # Netlify configuration
├── _redirects          # Netlify redirect rules
└── README.md           # Project documentation
```

## 🚀 Deployment

### Netlify Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/academic-resources-hub.git
   git push -u origin main
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Select the repository
   - Build settings:
     - Build command: (leave empty)
     - Publish directory: `.`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to Site settings → Domain management
   - Add your custom domain
   - Update DNS settings as per Netlify instructions

### Manual Deployment

1. **Compress files**
   ```bash
   zip -r academic-resources-hub.zip *
   ```

2. **Upload to Netlify**
   - Go to Netlify dashboard
   - Drag and drop the zip file to the deploy area

## 🎨 Customization

### Personal Information
Update the following in `index.html`:
- Name and title in the hero section
- Contact information
- Social media links
- Education details
- Projects and skills

### Color Theme
Modify CSS variables in `styles.css`:
```css
:root {
    --primary-color: #00ff88;    /* Change primary color */
    --secondary-color: #00cc6a;   /* Change secondary color */
    --dark-bg: #0a0a0a;          /* Change background color */
    /* ... other variables */
}
```

### Adding Resources
To add new resources:
1. Create resource links in the appropriate semester sections
2. Update the resource links with actual file paths or URLs
3. Add file handling in JavaScript for downloads

## 🔧 Development

### Local Development
1. Clone the repository
2. Open `index.html` in a web browser
3. For live server, use VS Code with Live Server extension

### Browser Support
- Chrome (Recommended)
- Firefox
- Safari
- Edge

### Performance Optimization
- Images are optimized for web
- CSS and JavaScript are minified
- Lazy loading for better performance
- Caching headers configured

## 📱 Responsive Design

The website is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## ♿ Accessibility

- Semantic HTML5 structure
- Keyboard navigation support
- ARIA labels where necessary
- High contrast colors
- Screen reader friendly

## 🔒 Security

- XSS protection headers
- Content Security Policy
- No external dependencies (except CDN for fonts and icons)
- Secure form handling

## 📈 SEO Features

- Meta tags for better search engine visibility
- Open Graph tags for social sharing
- Structured data markup
- Clean URLs
- Sitemap generation (handled by Netlify)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Ranchi University for the syllabus and curriculum
- Font Awesome for the icon library
- Google Fonts for typography
- Netlify for hosting platform

## 📞 Contact

- **Name**: Aryan Kumar
- **Email**: aryan.kumar@example.com
- **Location**: Ranchi, Jharkhand, India
- **Website**: [Your Website URL]

## 🔄 Future Enhancements

- [ ] User authentication system
- [ ] Resource upload functionality
- [ ] Discussion forum
- [ ] Progress tracking
- [ ] Mobile app version
- [ ] Integration with university systems
- [ ] Notification system for updates
- [ ] Multi-language support

---

Made with ❤️ by Aryan Kumar for the student community