import { Code, Brain, Globe, Wrench } from 'lucide-react'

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
  return (
    <section id="skills" className="py-20 px-4 bg-dark-800/30">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className="text-3xl font-bold text-white">Technical Skills</h2>
          <div className="flex-1 h-px bg-dark-600"></div>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass-card p-6 reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent-purple/10">
                  <category.icon className="text-accent-purple" size={20} />
                </div>
                <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map(skill => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-dark-600 text-gray-300 text-sm hover:bg-accent-cyan/10 hover:text-accent-cyan transition-colors cursor-default"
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
