const Research = () => {
  const researchPapers = [
    
  
    {
      title: "Privacy-Preserving Machine Learning in Healthcare Applications",
      authors: "Your Name, Dr. Bob Wilson, Prof. Sarah Brown",
      journal: "Nature Machine Intelligence",
      year: "2023",
      doi: "10.1234/nmi.2023.012",
      abstract: "A comprehensive study on implementing privacy-preserving techniques in healthcare machine learning applications, with practical implementations and evaluations.",
      keywords: ["Privacy", "Healthcare", "Machine Learning", "Federated Learning"],
      pdf: "/papers/privacy-healthcare-2023.pdf",
      featured: false
    },
    {
      title: "Real-Time Object Detection for Autonomous Vehicles",
      authors: "Your Name, Dr. Mike Davis",
      journal: "Computer Vision and Pattern Recognition (CVPR)",
      year: "2022",
      doi: "10.1234/cvpr.2022.078",
      abstract: "Novel real-time object detection framework specifically designed for autonomous vehicle applications, achieving 30fps on embedded hardware.",
      keywords: ["Computer Vision", "Object Detection", "Autonomous Vehicles", "Real-Time"],
      pdf: "/papers/object-detection-2022.pdf",
      featured: false
    },
  ]

  return (
    <section id="research" className="section-padding bg-primary-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
            Research Publications
          </h2>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Academic contributions and research papers in machine learning, 
            computer vision, and artificial intelligence.
          </p>
        </div>

        <div className="space-y-6">
          {researchPapers.map((paper, index) => (
            <div key={index} className={`bg-white rounded-lg p-6 shadow-sm border border-primary-100 ${
              paper.featured ? 'ring-2 ring-accent-200' : ''
            }`}>
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <h3 className="text-xl font-semibold text-primary-900 flex-1">
                      {paper.title}
                    </h3>
                    {paper.featured && (
                      <span className="bg-accent-500 text-white px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">
                        Featured
                      </span>
                    )}
                  </div>
                  
                  <p className="text-primary-600 mb-3">
                    <span className="font-medium">{paper.authors}</span>
                  </p>
                  
                  <p className="text-primary-500 mb-3">
                    <span className="font-medium">{paper.journal}</span> • {paper.year}
                  </p>
                  
                  <p className="text-primary-600 mb-4 leading-relaxed">
                    {paper.abstract}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {paper.keywords.map((keyword, keywordIndex) => (
                      <span 
                        key={keywordIndex}
                        className="bg-primary-100 text-primary-700 px-2 py-1 rounded-md text-xs font-medium"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-primary-500">
                      DOI: <a href={`https://doi.org/${paper.doi}`} className="text-accent-600 hover:text-accent-700">
                        {paper.doi}
                      </a>
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 lg:flex-shrink-0">
                  <a 
                    href={paper.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary text-center"
                  >
                    <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download PDF
                  </a>
                  <a 
                    href={`https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-center"
                  >
                    View Publication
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

export default Research 