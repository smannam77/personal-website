import { Github, ExternalLink, Folder } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import TiltCard from './TiltCard'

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
  const { isDark } = useTheme()

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Projects</h2>
          <div className={`flex-1 h-px ${isDark ? 'bg-dark-600' : 'bg-light-300'}`}></div>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <TiltCard key={index} className="reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className={`glass-card p-6 group transition-all duration-300 tilt-card h-full ${
                isDark ? 'hover:border-primary-500/30' : 'hover:border-primary-500/30'
              }`}>
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary-500/10 group-hover:bg-primary-500/20 transition-colors">
                    <Folder className="text-primary-500" size={24} />
                  </div>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      className={`transition-colors ${
                        isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'
                      }`}
                      aria-label="View on GitHub"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href="#"
                      className={`transition-colors ${
                        isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'
                      }`}
                      aria-label="View live"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                {/* Title and period */}
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-primary-500 transition-colors ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <p className="text-secondary-500 text-sm mb-4">{project.period}</p>

                {/* Description */}
                <p className={`text-sm mb-4 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-1 mb-4">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className={`flex flex-wrap gap-2 mt-auto pt-4 border-t ${isDark ? 'border-dark-600' : 'border-light-300'}`}>
                  {project.tech.map(tech => (
                    <span
                      key={tech}
                      className="text-xs text-primary-500 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
