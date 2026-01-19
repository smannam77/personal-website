import { Github, ExternalLink, Folder } from 'lucide-react'

const projects = [
  {
    title: 'GraderBot: Automated LLM Grading',
    description: 'An LLM-powered grading system processing 200+ submissions weekly for a UCSD computational biology course. Features Claude API integration with structured outputs and retries, FastAPI services, and CLI tools enabling batch grading of 50+ assignments in minutes.',
    tech: ['Python', 'FastAPI', 'LLM APIs', 'Pydantic'],
    period: 'Oct 2025 — Present',
    highlights: [
      'Deployed for live UCSD course',
      'Pluggable multi-LLM support',
      'Pydantic schema validation',
    ],
  },
  {
    title: 'FinSage: Behavioral Finance Analytics',
    description: 'A full-stack analytics platform analyzing 10K+ trades to identify behavioral patterns like panic selling. Features Flask APIs for trade ingestion and ARIMA forecasting, interactive React dashboard with 5+ visualization components, and CI/CD with GitHub Actions and MLflow.',
    tech: ['Python', 'Flask', 'React', 'scikit-learn', 'ARIMA'],
    period: 'Sep 2025 — Present',
    highlights: [
      'Real-time behavioral insights',
      'One-click model retraining',
      'MLflow model management',
    ],
  },
]

function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className="text-3xl font-bold text-white">Projects</h2>
          <div className="flex-1 h-px bg-dark-600"></div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card p-6 group hover:border-accent-cyan/30 transition-all duration-300 hover:-translate-y-1 reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-accent-cyan/10 group-hover:bg-accent-cyan/20 transition-colors">
                  <Folder className="text-accent-cyan" size={24} />
                </div>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-accent-cyan transition-colors"
                    aria-label="View on GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-accent-cyan transition-colors"
                    aria-label="View live"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Title and period */}
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                {project.title}
              </h3>
              <p className="text-accent-purple text-sm mb-4">{project.period}</p>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-1 mb-4">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan"></span>
                    {highlight}
                  </li>
                ))}
              </ul>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-dark-600">
                {project.tech.map(tech => (
                  <span
                    key={tech}
                    className="text-xs text-accent-cyan font-mono"
                  >
                    {tech}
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

export default Projects
