import heroImg from './assets/hero.png'

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="text-xl font-bold text-purple-600">
          Portfolio
        </a>
        <ul className="flex gap-8 text-sm font-medium">
          <li>
            <a href="#home" className="text-gray-600 hover:text-purple-600 transition-colors">
              Home
            </a>
          </li>
          <li>
            <a href="#experiences" className="text-gray-600 hover:text-purple-600 transition-colors">
              Experiences
            </a>
          </li>
          <li>
            <a href="#contact" className="text-gray-600 hover:text-purple-600 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

function Home() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 px-6">
      <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-purple-500 shadow-lg mb-8">
        <img
          src={heroImg}
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Welcome to My Portfolio
      </h1>
      <p className="text-lg text-gray-500 max-w-md">
        A brief description about yourself goes here.
      </p>
    </section>
  )
}

function Experiences() {
  return (
    <section id="experiences" className="min-h-screen py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Experiences
        </h2>
        <div className="space-y-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold text-purple-600">Job Title</h3>
            <p className="text-gray-400 text-sm mb-2">Company Name &middot; 2023 - Present</p>
            <p className="text-gray-600">
              Describe your role and responsibilities here.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-semibold text-purple-600">Job Title</h3>
            <p className="text-gray-400 text-sm mb-2">Company Name &middot; 2021 - 2023</p>
            <p className="text-gray-600">
              Describe your role and responsibilities here.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="min-h-screen flex flex-col items-center justify-center px-6">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Get in Touch
      </h2>
      <div className="text-center space-y-4">
        <p className="text-gray-600">
          Email: <a href="mailto:you@example.com" className="text-purple-600 hover:underline">you@example.com</a>
        </p>
        <div className="flex gap-4 justify-center mt-6">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-purple-600 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-purple-600 transition-colors">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-purple-600 transition-colors">
            Twitter
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <div>
      <Header />
      <Home />
      <Experiences />
      <Contact />
    </div>
  )
}
