import { Mail, Linkedin, Github, Phone } from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        {/* Section title */}
        <p className="text-accent-cyan text-sm font-medium mb-2 reveal">What's Next?</p>
        <h2 className="text-4xl font-bold text-white mb-6 reveal" style={{ transitionDelay: '0.1s' }}>
          Get In Touch
        </h2>

        {/* Description */}
        <p className="text-gray-400 mb-8 reveal" style={{ transitionDelay: '0.2s' }}>
          I'm currently looking for new opportunities in AI/ML and software development.
          Whether you have a question, a project idea, or just want to say hi,
          my inbox is always open!
        </p>

        {/* Contact button */}
        <a
          href="mailto:smannam77@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-accent-cyan text-accent-cyan hover:bg-accent-cyan/10 transition-all duration-300 glow-hover reveal"
          style={{ transitionDelay: '0.3s' }}
        >
          <Mail size={20} />
          Say Hello
        </a>

        {/* Social links */}
        <div className="flex justify-center gap-6 mt-12 reveal" style={{ transitionDelay: '0.4s' }}>
          <a
            href="tel:9492206747"
            className="text-gray-400 hover:text-accent-cyan transition-colors"
            aria-label="Phone"
          >
            <Phone size={24} />
          </a>
          <a
            href="mailto:smannam77@gmail.com"
            className="text-gray-400 hover:text-accent-cyan transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/srikar-mannam/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent-cyan transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://github.com/smannam77"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent-cyan transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-20 pt-8 border-t border-dark-700">
          <p className="text-gray-500 text-sm">
            Designed & Built by Srikar Mannam
          </p>
          <p className="text-gray-600 text-xs mt-2">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  )
}

export default Contact
