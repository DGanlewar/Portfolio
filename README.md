# Professional Portfolio

A modern, responsive portfolio website built with React and Tailwind CSS. Features a minimalistic design showcasing skills, projects, research papers, and downloadable resume.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Minimalistic UI**: Clean, professional design with smooth animations
- **Skills Section**: Visual representation of technical skills with progress bars
- **Projects Gallery**: Showcase your work with images, descriptions, and links
- **Research Papers**: Display academic publications with abstracts and download links
- **Resume Download**: Easy access to downloadable resume
- **Contact Information**: Professional contact details and social links
- **Smooth Navigation**: Fixed navbar with smooth scrolling to sections

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Inter Font** - Clean, readable typography

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio1
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Customization

### Personal Information

Update the following files with your information:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Replace "Your Name" with your actual name
   - Update the introduction text
   - Modify the description to match your background

2. **Skills Section** (`src/components/Skills.jsx`):
   - Update skill categories and proficiency levels
   - Add or remove skills based on your expertise
   - Modify skill percentages to reflect your experience

3. **Projects Section** (`src/components/Projects.jsx`):
   - Replace sample projects with your actual projects
   - Update project descriptions, technologies, and links
   - Add your own project images (replace Unsplash URLs)
   - Update GitHub and live demo links

4. **Research Section** (`src/components/Research.jsx`):
   - Replace sample papers with your actual research publications
   - Update paper titles, authors, journals, and DOIs
   - Add your actual PDF files to the `public/papers/` directory

5. **Resume Section** (`src/components/Resume.jsx`):
   - Update contact information (email, GitHub, LinkedIn, location)
   - Replace experience and education with your actual details
   - Add your actual resume PDF to `public/resume.pdf`

6. **Footer** (`src/components/Footer.jsx`):
   - Update social media links
   - Replace "Your Name" with your actual name

### Styling

The portfolio uses a minimalistic color scheme:

- **Primary Colors**: Grays (primary-50 to primary-900)
- **Accent Color**: Blue (accent-500)
- **Background**: White and light gray

To customize colors, edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Your custom gray scale
  },
  accent: {
    // Your custom accent color
  }
}
```

### Adding Your Resume

1. Replace `public/resume.pdf` with your actual resume
2. The download link will automatically work

### Adding Research Papers

1. Create a `public/papers/` directory
2. Add your PDF files to this directory
3. Update the file paths in `src/components/Research.jsx`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages: `npm install -D gh-pages`
2. Add to package.json:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```
3. Deploy: `npm run deploy`

## Project Structure

```
portfolio1/
├── public/
│   ├── resume.pdf          # Your resume
│   └── papers/            # Research paper PDFs
├── src/
│   ├── components/
│   │   ├── Navbar.jsx     # Navigation component
│   │   ├── Hero.jsx       # Introduction section
│   │   ├── Skills.jsx     # Skills showcase
│   │   ├── Projects.jsx   # Projects gallery
│   │   ├── Research.jsx   # Research papers
│   │   ├── Resume.jsx     # Resume and contact
│   │   └── Footer.jsx     # Footer with social links
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # App entry point
│   └── index.css          # Global styles and Tailwind
├── tailwind.config.js     # Tailwind configuration
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help customizing the portfolio, please open an issue on GitHub.
