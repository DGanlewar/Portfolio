const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        "React", "JavaScript", "TypeScript", "HTML/CSS", "Tailwind CSS", "Next.js"
      ]
    },
    {
      category: "Backend Development",
      skills: [
        "Node.js", "Python", "Express.js", "PostgreSQL", "MongoDB", "REST APIs"
      ]
    },
    {
      category: "Tools & Others",
      skills: [
        "Git", "Docker", "AWS", "Linux", "Jupyter", "VS Code", "Postman", "Cursor", "DaisyUI", "Canva", "Shadcn UI"
      ]
    }
  ]

  return (
    <section id="skills" className="section-padding bg-primary-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            A comprehensive set of technical skills developed through years of experience 
            in software development and research.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-orange-100 hover-lift">
              <h3 className="text-xl font-semibold text-primary-900 mb-6">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex}
                    className="bg-orange-50 text-primary-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-orange-200 hover:text-green-700 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills 