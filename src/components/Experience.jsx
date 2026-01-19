import { Briefcase, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    title: 'Undergraduate Researcher — AI & Computational Biology',
    company: 'Jinich Lab, UC San Diego',
    location: 'La Jolla, CA',
    period: 'Jan 2025 — Present',
    points: [
      'Applied protein language models to predict enzyme-substrate specificity, accelerating experimental prioritization across 1,000+ sequences',
      'Screened 50+ protein sequence candidates, shortlisting top targets for early-stage drug discovery validation',
      'Trained TensorFlow and PyTorch models on 10K+ samples, improving prediction reliability through reproducible pipelines',
      'Automated grading pipelines in Python, reducing manual evaluation time by 80% for 50+ students per assignment cycle',
    ],
  },
  {
    title: 'Software and Data Intern',
    company: 'Lavner Inc.',
    location: 'Los Angeles, CA',
    period: 'Jun 2025 — Aug 2025',
    points: [
      'Analyzed 500+ support tickets using Python and SQL, surfacing recurring issues that informed product fixes',
      'Launched an internal IT support chatbot using NLP, reducing manual support workload by 40%',
      'Achieved 100% positive feedback from pilot users through iterative testing and debugging of chatbot responses',
      'Architected a scalable backend supporting 200+ concurrent users, ensuring zero downtime during peak usage',
    ],
  },
  {
    title: 'Machine Learning Project Developer',
    company: 'Data Science Student Society, UC San Diego',
    location: 'San Diego, CA',
    period: 'Jan 2025 — Jun 2025',
    points: [
      'Designed and tuned an XGBoost model (R² = 0.96) to forecast GDP and inflation using macroeconomic indicators',
      'Engineered 15+ time-series features (lagged, rolling, macro), boosting model performance over baseline',
      'Benchmarked 5+ regression models using scikit-learn pipelines, selecting XGBoost based on cross-validation performance',
      'Delivered an end-to-end ML pipeline from data ingestion to model deployment in a 4-person team',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-dark-800/30">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className="text-3xl font-bold text-white">Experience</h2>
          <div className="flex-1 h-px bg-dark-600"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-dark-600"></div>

          {/* Experience items */}
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 md:pl-20 pb-12 last:pb-0 reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-accent-cyan border-4 border-dark-900"></div>

              {/* Content card */}
              <div className="glass-card p-6 hover:border-accent-cyan/30 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-accent-cyan">
                      <Briefcase size={16} />
                      <span className="text-sm">{exp.company}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-gray-400 text-sm">
                      <span className="text-accent-purple mt-1.5">▹</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
