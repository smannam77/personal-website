import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react'

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-16">
      <div className="text-center max-w-3xl mx-auto">
        {/* Greeting */}
        <p className="text-accent-cyan text-lg mb-4 animate-fade-in">
          Hi, my name is
        </p>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 animate-slide-up">
          <span className="gradient-text">Srikar Mannam</span>
        </h1>

        {/* Tagline */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-400 font-medium mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          AI/ML Developer & Researcher
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Cognitive Science student at UC San Diego specializing in AI, Machine Learning,
          and Neural Computation. Building intelligent systems that make a difference.
        </p>

        {/* Social links */}
        <div className="flex justify-center gap-6 mb-12 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <a
            href="https://github.com/smannam77"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent-cyan transition-colors duration-200 glow-hover p-2 rounded-lg"
            aria-label="GitHub"
          >
            <Github size={28} />
          </a>
          <a
            href="https://www.linkedin.com/in/srikar-mannam/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-accent-cyan transition-colors duration-200 glow-hover p-2 rounded-lg"
            aria-label="LinkedIn"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:smannam77@gmail.com"
            className="text-gray-400 hover:text-accent-cyan transition-colors duration-200 glow-hover p-2 rounded-lg"
            aria-label="Email"
          >
            <Mail size={28} />
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="#about"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-dark-900 font-semibold hover:opacity-90 transition-opacity animate-slide-up glow-hover"
          style={{ animationDelay: '0.4s' }}
        >
          Learn More
          <ChevronDown size={20} />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-gray-500" size={24} />
      </div>
    </section>
  )
}

export default Hero
