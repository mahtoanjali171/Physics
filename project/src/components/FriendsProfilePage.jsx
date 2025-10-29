import React from "react";

export default function LandingPage() {
  const topics = [
    {
      title: "Mechanics",
      description:
        "Study of motion, forces, and energy — from Newton’s laws to rotational dynamics.",
      icon: "⚙️",
    },
    {
      title: "Thermodynamics",
      description:
        "Explore heat, work, and the laws governing energy transfer in physical systems.",
      icon: "🔥",
    },
    {
      title: "Electromagnetism",
      description:
        "Understand electric and magnetic fields, circuits, and Maxwell’s equations.",
      icon: "⚡",
    },
    {
      title: "Optics",
      description:
        "Dive into the fascinating behavior of light, reflection, refraction, and lenses.",
      icon: "🔦",
    },
    {
      title: "Quantum Physics",
      description:
        "Discover the mysterious world of particles, probabilities, and wavefunctions.",
      icon: "🧬",
    },
    {
      title: "Relativity",
      description:
        "Space, time, and gravity — Einstein’s theories that changed our universe.",
      icon: "🌌",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white flex flex-col items-center justify-start p-8 overflow-hidden">
      {/* === Embedded animations === */}
      <style>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes glow {
          0%, 100% { text-shadow: 0 0 10px rgba(14,165,233,0.6); }
          50% { text-shadow: 0 0 25px rgba(14,165,233,0.9); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-out; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
      `}</style>

      {/* === Hero Section === */}
      <header className="text-center mt-14 mb-14 animate-fadeIn z-10">
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 animate-glow">
          ⚛️ Explore The World of Physics
        </h1>
        <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
          Discover the elegant laws that govern everything — from subatomic
          particles to the vastness of the universe.
        </p>
        <button
          onClick={() =>
            window.scrollTo({ top: 600, behavior: "smooth" })
          }
          className="mt-8 px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold shadow-md transition-transform transform hover:scale-105"
        >
          Explore Topics ↓
        </button>
      </header>

      {/* === Topics Grid === */}
      <section
        id="topics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl z-10 animate-fadeIn"
      >
        {topics.map((topic, i) => (
          <div
            key={i}
            className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600 p-6 shadow-lg hover:shadow-xl hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2 animate-float"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <div className="text-5xl mb-4 text-cyan-400">{topic.icon}</div>
            <h2 className="text-2xl font-semibold text-cyan-300 mb-2">
              {topic.title}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {topic.description}
            </p>
          </div>
        ))}
      </section>

      {/* === Background Effects === */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-600/10 blur-3xl rounded-full"></div>

      {/* === Footer === */}
      <footer className="mt-20 text-slate-500 text-sm text-center z-10">
        © {new Date().getFullYear()} PhysicsVerse — Built with React + Tailwind
      </footer>
    </div>
  );
}
