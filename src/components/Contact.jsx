import { Mail, Linkedin, Github, Phone } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

function Contact() {
  const { isDark } = useTheme()

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Section title */}
        <p className="text-primary-500 text-sm font-medium mb-2 reveal">What's Next?</p>
        <h2 className={`text-4xl font-bold mb-6 reveal ${isDark ? 'text-white' : 'text-gray-900'}`} style={{ transitionDelay: '0.1s' }}>
          Get In Touch
        </h2>

        {/* Description */}
        <p className={`mb-8 reveal ${isDark ? 'text-gray-400' : 'text-gray-600'}`} style={{ transitionDelay: '0.2s' }}>
          I'm currently looking for new opportunities in AI/ML and software development.
          Whether you have a question, a project idea, or just want to say hi,
          my inbox is always open!
        </p>

        {/* Contact button */}
        <a
          href="mailto:smannam77@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-primary-500 text-primary-500 hover:bg-primary-500/10 transition-all duration-300 glow-hover reveal"
          style={{ transitionDelay: '0.3s' }}
        >
          <Mail size={20} />
          Say Hello
        </a>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-12 reveal" style={{ transitionDelay: '0.4s' }}>
          <a
            href="tel:9492206747"
            className={`transition-colors ${isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'}`}
            aria-label="Phone"
          >
            <Phone size={24} />
          </a>
          <a
            href="mailto:smannam77@gmail.com"
            className={`transition-colors ${isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'}`}
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/srikar-mannam/"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'}`}
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/smannam77"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${isDark ? 'text-gray-400 hover:text-primary-400' : 'text-gray-500 hover:text-primary-600'}`}
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
        </div>

        {/* Footer */}
        <footer className={`mt-20 pt-8 border-t ${isDark ? 'border-dark-700' : 'border-light-300'}`}>
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Designed & Built by Srikar Mannam
          </p>
          <p className={`text-xs mt-2 ${isDark ? 'text-gray-600' : 'text-gray-300'}`}>
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
