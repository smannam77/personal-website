import { Code, Brain, Globe, Wrench } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import TiltCard from './TiltCard'

const skillCategories = [
  {
    title: 'Languages',
    icon: Code,
    skills: ['Python', 'SQL', 'C++', 'Java', 'JavaScript', 'R'],
  },
  {
    title: 'ML / Data',
    icon: Brain,
    skills: ['TensorFlow', 'PyTorch', 'scikit-learn', 'pandas', 'NumPy', 'Hugging Face', 'Matplotlib', 'Seaborn'],
  },
  {
    title: 'Web / Frameworks',
    icon: Globe,
    skills: ['Flask', 'FastAPI', 'React', 'Node.js'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Git', 'Docker', 'AWS', 'Azure', 'GitHub Actions', 'Databricks', 'Tableau', 'Power BI', 'Linux'],
  },
]

function Skills() {
  const { isDark } = useTheme()

  return (
    <section id="skills" className="py-20 px-4 section-alt">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Technical Skills</h2>
          <div className={`flex-1 h-px ${isDark ? 'bg-dark-600' : 'bg-light-300'}`}></div>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <TiltCard key={category.title} className="reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className="glass-card p-6 tilt-card h-full">
                {/* Category header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-secondary-500/10">
                    <category.icon className="text-secondary-500" size={20} />
                  </div>
                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{category.title}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors cursor-default ${
                        isDark
                          ? 'bg-dark-600 text-gray-300 hover:bg-primary-500/10 hover:text-primary-400'
                          : 'bg-light-200 text-gray-700 hover:bg-primary-500/10 hover:text-primary-600'
                      }`}
                    >
                      {skill}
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

export default Skills
