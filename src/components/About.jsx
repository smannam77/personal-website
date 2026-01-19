import { GraduationCap, BookOpen } from 'lucide-react'

const coursework = [
  'Deep Learning',
  'Machine Learning',
  'Artificial Intelligence',
  'Data Structures',
  'Mathematical Statistics',
  'Linear Algebra',
]

function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="flex items-center gap-4 mb-12 reveal">
          <h2 className="text-3xl font-bold text-white">About Me</h2>
          <div className="flex-1 h-px bg-dark-600"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* About text */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="text-gray-400 leading-relaxed mb-6">
              I'm a passionate developer and researcher focused on leveraging AI and machine learning
              to solve real-world problems. Currently pursuing my B.S. in Cognitive Science with a
              specialization in AI, ML & Neural Computation at UC San Diego.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My work spans from computational biology research to building full-stack analytics
              platforms. I love turning complex data into actionable insights and creating tools
              that help people work smarter.
            </p>
          </div>

          {/* Education card */}
          <div className="glass-card p-6 reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent-cyan/10">
                <GraduationCap className="text-accent-cyan" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white">Education</h3>
            </div>

            <div className="mb-4">
              <h4 className="text-white font-medium">University of California San Diego</h4>
              <p className="text-gray-400 text-sm">La Jolla, CA</p>
            </div>

            <p className="text-gray-300 text-sm mb-2">
              B.S. Cognitive Science (AI, ML & Neural Computation)
            </p>
            <p className="text-gray-400 text-sm mb-4">
              Minors: Data Science & Business Analytics
            </p>
            <p className="text-accent-cyan text-sm">
              Sep 2023 — Jun 2027
            </p>
          </div>
        </div>

        {/* Coursework */}
        <div className="mt-12 reveal" style={{ transitionDelay: '0.3s' }}>
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-accent-purple" size={20} />
            <h3 className="text-lg font-semibold text-white">Relevant Coursework</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {coursework.map(course => (
              <span
                key={course}
                className="px-4 py-2 rounded-full bg-dark-700 text-gray-300 text-sm border border-dark-600 hover:border-accent-cyan/50 transition-colors"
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
