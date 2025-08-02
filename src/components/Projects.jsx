const Projects = () => {
  const projects = [
    {
      title: "Crime-Suspect-identification-By-CCTV-Footage-and-Live-Streaming",
      description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment integration.",
      technologies: ["Node JS", "Python Shell", "Sklearn", "Tensorflow", "Keras", "OpenCV", "Flask"],
      image: "/project1.jpeg",
      github: "https://github.com/yourusername/ecommerce-platform",
      live: "https://ecommerce-platform.vercel.app",
      featured: true
    },
    {
      title: "Machine Learning Dashboard",
      description: "An interactive dashboard for visualizing machine learning model performance and data insights. Built with Python, Streamlit, and various ML libraries.",
      technologies: [""],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/ml-dashboard",
      live: "https://ml-dashboard.herokuapp.com",
      featured: true
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, team collaboration features, and progress tracking.",
      technologies: ["React", "Firebase", "Tailwind CSS", "React Query"],
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/task-manager",
      live: "https://task-manager-app.vercel.app",
      featured: false
    },
    {
      title: "Weather Forecast API",
      description: "A RESTful API for weather forecasting with caching, rate limiting, and multiple data sources integration.",
      technologies: ["Node.js", "Express", "Redis", "JWT", "OpenWeather API"],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/weather-api",
      live: "https://weather-api.herokuapp.com",
      featured: false
    },
    {
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Tailwind CSS. Features smooth animations and clean design.",
      technologies: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/portfolio",
      live: "https://your-portfolio.vercel.app",
      featured: false
    },
    {
      title: "Data Visualization Tool",
      description: "An interactive data visualization tool for creating charts, graphs, and dashboards from CSV and JSON data.",
      technologies: ["React", "D3.js", "TypeScript", "Chart.js"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      github: "https://github.com/yourusername/data-viz-tool",
      live: "https://data-viz-tool.vercel.app",
      featured: false
    }
  ]

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            A collection of projects showcasing my skills in full-stack development, 
            machine learning, and data science.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-sm border border-primary-100 hover-lift group">
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Featured
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-primary-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-black mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="bg-orange-200 text-black px-2 py-1 rounded-md text-xs font-medium hover:bg-accent-100 hover:text-accent-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-green-700 text-sm font-medium flex items-center gap-1 hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Code
                  </a>
                  <a 
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-green-700 text-sm font-medium flex items-center gap-1 hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects 