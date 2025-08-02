const ProfessionalPhoto = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            About Me
          </h2>
          <p className="text-lg text-black max-w-2xl mx-auto">
            Get to know me better through my professional journey and personal interests!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Professional Photo */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="/profile-photo.jpg" 
                  alt="Dnyaneshwar - Professional Photo"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/me.jpeg"
                  }}
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-500 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-orange-400 rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-primary-900 mb-4">
                Dnyaneshwar Ganlewar
              </h3>
              <p className="text-xl text-orange-600 font-medium mb-6">
                MERN Stack Developer & Researcher
              </p>
            </div>

            <div className="space-y-4 text-primary-700 leading-relaxed">
              <p>
                I'm a passionate MERN Stack developer with a strong foundation in modern web technologies. 
                My journey in software development began with a curiosity for creating impactful solutions 
                that solve real-world problems.
              </p>
              
              <p>
                With expertise in React, Node.js, MongoDB, and Express.js, I specialize in building 
                scalable full-stack applications. I believe in writing clean, maintainable code and 
                staying up-to-date with the latest industry trends and best practices.
              </p>
              
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open-source 
                projects, or sharing knowledge with the developer community. I'm always excited to take on 
                new challenges and collaborate on innovative projects.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">2+</div>
                <div className="text-sm text-orange-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">10+</div>
                <div className="text-sm text-orange-600">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">5+</div>
                <div className="text-sm text-orange-600">Technologies</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://github.com/DGanlewar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-orange-100 hover:bg-orange-200 text-black-700 hover:text-green-700 p-3 rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a 
                href="https://linkedin.com/in/dnyaneshwar-ganlewar" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-orange-100 hover:bg-orange-200 text-black-700 hover:text-green-700 p-3 rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="mailto:dganlewar@gmail.com" 
                className="bg-orange-100 hover:bg-orange-200 text-black-700 hover:text-green-700 p-3 rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProfessionalPhoto 