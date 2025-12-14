import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-16">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Soft Silk Background"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6 animate-[fade-in_1s_ease-out]">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">Digital Experiences</span>
            <br /> with Grace.
          </h1>
          <p className="mb-8 text-lg font-normal text-slate-600 lg:text-xl sm:px-16 lg:px-48">
            I craft soft, intuitive, and highly performant web applications using modern technologies.
          </p>
          <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
            <a href="#projects" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-full bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 transition-all shadow-lg hover:shadow-blue-500/30">
              View Projects
              <svg className="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
              </svg>
            </a>
            <a href="#contact" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-slate-900 rounded-full border border-slate-200 hover:bg-slate-50 focus:ring-4 focus:ring-slate-100 transition-all glass">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white/50 relative z-10">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16">
          <div className="mx-auto max-w-screen-sm text-center mb-16">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-slate-900">Featured Projects</h2>
            <p className="font-light text-slate-500 lg:mb-16 sm:text-xl">Some of my recent work focusing on clean UI and robust architecture.</p>
          </div>
          <div className="grid gap-8 mb-6 lg:mb-16 md:grid-cols-2">
            {/* Project Card 1 */}
            <div className="glass rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
              <div className="h-48 bg-slate-100 rounded-xl mb-4 overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-lg">Project Image</div>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">E-Commerce Dashboard</h3>
              <p className="text-slate-500 mb-4">A complete analytics dashboard for online retailers built with Next.js and Python.</p>
              <div className="flex gap-2">
                <span className="bg-blue-50 text-blue-600 text-xs font-medium px-2.5 py-0.5 rounded-full">Next.js</span>
                <span className="bg-green-50 text-green-600 text-xs font-medium px-2.5 py-0.5 rounded-full">FastAPI</span>
              </div>
            </div>
            {/* Project Card 2 */}
            <div className="glass rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300">
              <div className="h-48 bg-slate-100 rounded-xl mb-4 overflow-hidden relative group">
                <div className="absolute inset-0 flex items-center justify-center text-slate-300 text-lg">Project Image</div>
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-900">Task Management App</h3>
              <p className="text-slate-500 mb-4">Real-time collaborative task manager with drag-and-drop interface.</p>
              <div className="flex gap-2">
                <span className="bg-blue-50 text-blue-600 text-xs font-medium px-2.5 py-0.5 rounded-full">React</span>
                <span className="bg-indigo-50 text-indigo-600 text-xs font-medium px-2.5 py-0.5 rounded-full">PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
