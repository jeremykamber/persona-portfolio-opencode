export default function App() {
  const projects = [
    { name: "DeepBound", description: "AI product lab work", url: "#" },
    { name: "Echo", description: "AI journaling project under Bringforth Studio", url: "#" },
    { name: "Koda", description: "Voice-to-agent workflow; founding team", url: "#" },
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <header className="max-w-6xl mx-auto px-4 py-8">
        <nav className="flex justify-between items-center" aria-label="Main navigation">
          <h1 className="text-2xl font-bold text-neon">Jeremy Kamber</h1>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24" aria-labelledby="hero-heading">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gray-800 border-4 border-neon flex items-center justify-center">
            <span className="text-gray-500 text-sm">Photo</span>
          </div>
          <div className="text-center md:text-left">
            <h2 id="hero-heading" className="text-4xl md:text-5xl font-extrabold mb-4">
              Informatics sophomore at UW Seattle
            </h2>
            <p className="text-xl text-gray-400 mb-6">
              Founder @ Bringforth Studio • Building DeepBound, Echo, Koda
            </p>
            <a
              href="#contact"
              className="inline-block bg-neon text-gray-900 font-bold py-3 px-8 rounded hover:bg-neon/80 transition"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4">
        <section className="mb-16" aria-labelledby="about-heading">
          <h2 id="about-heading" className="text-3xl font-bold text-neon mb-6">About</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Half-Swiss. Languages: Swiss German, High German (B2-C1), French (B1). Based in Seattle for school; home base NJ. Loves tennis, poker, gym, and jazz piano.
          </p>
        </section>

        <section className="mb-16" aria-labelledby="projects-heading">
          <h2 id="projects-heading" className="text-3xl font-bold text-neon mb-6">Projects</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <li key={project.name}>
                <a
                  href={project.url}
                  className="block p-6 bg-gray-800 rounded-lg border-2 border-transparent hover:border-neon transition"
                >
                  <h3 className="text-xl font-semibold text-neon mb-2">{project.name}</h3>
                  <p className="text-gray-400">{project.description}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="mb-16" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="text-3xl font-bold text-neon mb-6">Contact</h2>
          <form className="max-w-lg space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:border-neon focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:border-neon focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded focus:border-neon focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-neon text-gray-900 font-bold py-3 px-8 rounded hover:bg-neon/80 transition"
            >
              Send Message
            </button>
          </form>
          <p className="mt-4 text-gray-400">Email: jeremynkamber@gmail.com</p>
        </section>
      </main>

      <footer className="bg-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Jeremy Kamber. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
