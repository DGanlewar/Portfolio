const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/banner.png" 
          alt="Professional background"
          className="w-full h-full object-cover"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Animated greeting */}
          <div className="mb-6 animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              Hi, I'm <span className="text-orange-400">Dnyaneshwar</span>
            </h1>
          </div>

          {/* Animated subtitle */}
          <div className="mb-14 animate-slide-up">
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              A passionate MERN Stack developer and researcher focused on creating innovative solutions 
              and contributing to cutting-edge research in technology.
            </p>
          </div>

          {/* Animated description */}
          {/* <div className="mb-12 animate-slide-up-delay">
            <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">
              I specialize in full-stack development and machine learning. 
              With expertise in modern web technologies and a strong foundation in research methodologies, 
              I bring ideas to life through code and contribute to the advancement of technology.
            </p>
          </div> */}
          
          {/* Animated buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay">
            <button 
              onClick={() => scrollToSection('projects')}
              className="btn-primary bg-orange-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              View My Work
            </button>
            <button 
              onClick={() => scrollToSection('resume')}
              className="btn-secondary bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/20"
            >
              Download Resume
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn-secondary bg-white/10 hover:bg-white/20 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm border border-white/20"
            >
              Get In Touch
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent-500/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-white/10 rounded-full blur-lg animate-pulse delay-500"></div>
    </section>
  )
}

export default Hero 