import { GraduationCap, BookOpen } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const coursework = [
  'Deep Learning',
  'Machine Learning',
  'Artificial Intelligence',
  'Data Structures',
  'Mathematical Statistics',
  'Linear Algebra',
]

function About() {
  const { isDark } = useTheme()

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>About Me</h2>
          <div className={`flex-1 h-px ${isDark ? 'bg-dark-600' : 'bg-light-300'}`}></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* About text */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <p className={`leading-relaxed mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              I'm a passionate developer and researcher focused on leveraging AI and machine learning
              to solve real-world problems. Currently pursuing my B.S. in Cognitive Science with a
              specialization in AI, ML & Neural Computation at UC San Diego.
            </p>
            <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              My work spans from computational biology research to building full-stack analytics
              platforms. I love turning complex data into actionable insights and creating tools
              that help people work smarter.
            </p>
          </div>

          {/* Education card */}
          <div className="glass-card p-6 reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary-500/10">
                <GraduationCap className="text-primary-500" size={24} />
              </div>
              <h3 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Education</h3>
            </div>

            <div className="mb-4">
              <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>University of California San Diego</h4>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>La Jolla, CA</p>
            </div>

            <p className={`text-sm mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
              B.S. Cognitive Science (AI, ML & Neural Computation)
            </p>
            <p className={`text-sm mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              Minors: Data Science & Business Analytics
            </p>
            <p className="text-primary-500 text-sm">
              Sep 2023 — Jun 2027
            </p>
          </div>
        </div>

        {/* Coursework */}
        <div className="mt-12 reveal" style={{ transitionDelay: '0.3s' }}>
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-secondary-500" size={20} />
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Relevant Coursework</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {coursework.map(course => (
              <span
                key={course}
                className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                  isDark
                    ? 'bg-dark-700 text-gray-300 border-dark-600 hover:border-primary-500/50'
                    : 'bg-white text-gray-700 border-light-300 hover:border-primary-500/50 shadow-sm'
                }`}
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
