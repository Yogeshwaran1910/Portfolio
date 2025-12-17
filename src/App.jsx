import React, { useEffect, useRef, useState } from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaPhone, 
  FaExternalLinkAlt,
  FaLaptopCode,
  FaDatabase,
  FaExchangeAlt,
  FaBrain,
  FaBars,
  FaTimes,
  FaCode,
  FaTools,
  FaGraduationCap,
  FaTrophy
} from 'react-icons/fa';

function App() {
  const observer = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Particle background canvas
  useEffect(() => {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 1 + 0.3,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(103, 232, 249, ${p.opacity})`;
        ctx.fill();

        p.y -= p.speed;
        if (p.y < -10) p.y = canvas.height + 10;
        p.x += Math.sin(p.y / 100) * 0.8;
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll reveal animations
  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0', 'scale-100');
          entry.target.classList.remove('opacity-0', 'translate-y-12', 'scale-95');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      el.classList.add('opacity-0', 'translate-y-12', 'scale-95', 'transition-all', 'duration-1000', 'ease-out');
      observer.current.observe(el);
    });

    return () => observer.current?.disconnect();
  }, []);

  return (
    <>
      {/* Particle Background */}
      <canvas id="particles-canvas" className="fixed inset-0 -z-10 pointer-events-none" />

      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-gray-900/90 backdrop-blur-2xl z-50 border-b border-cyan-500/20 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Yogeshwaran A
          </h1>

          <nav className="hidden lg:flex space-x-10">
            {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-200 hover:text-cyan-400 transition-all duration-300 font-medium text-lg relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-purple-500 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <a href="https://github.com/yogeshwaran1910" target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-cyan-400 transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/yogeshwaran-aravindan-9201a032a/" target="_blank" rel="noopener noreferrer" className="text-2xl text-gray-300 hover:text-purple-400 transition">
              <FaLinkedin />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-3xl text-cyan-400"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-gray-900/95 backdrop-blur-2xl border-b border-cyan-500/30 shadow-2xl">
            {['About', 'Skills', 'Projects', 'Education', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-4 text-center text-xl text-gray-200 hover:text-cyan-400 hover:bg-cyan-900/20 transition"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center px-8 pt-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/10 to-purple-900/20 pointer-events-none" />
        <div className="z-10 max-w-5xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 animate-on-scroll">
            <span className="bg-gradient-to-r from-cyan-300 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Yogeshwaran A
            </span>
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold text-cyan-300 mb-10 animate-on-scroll delay-200">
            Aspiring Java Developer
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-16 leading-relaxed animate-on-scroll delay-400">
            Electronics & Communication Engineering graduate passionate about backend development using Java, Spring Boot, REST APIs, and SQL. 
            Building scalable solutions and solving real-world problems through clean, efficient code.
          </p>
          <div className="flex flex-col md:flex-row gap-8 justify-center animate-on-scroll delay-600">
            <a
              href="#contact"
              className="px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-black font-bold text-xl shadow-2xl shadow-purple-500/50 hover:scale-110 hover:shadow-cyan-500/60 transition-all duration-500"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="px-12 py-6 border-4 border-cyan-400 rounded-full text-cyan-400 font-bold text-xl hover:bg-cyan-400/20 hover:border-purple-400 hover:text-purple-300 transition-all duration-500"
            >
              View Projects
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-8 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 animate-on-scroll">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">About Me</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-on-scroll delay-200">
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
                Electronics and Communication Engineering graduate with strong hands-on experience in backend development using Java, Spring Boot, and SQL. 
                Skilled in building RESTful APIs, managing databases with JPA/Hibernate, and debugging complex issues under pressure.
              </p>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                Passionate about writing clean, maintainable code and contributing to fast-paced, impactful development teams.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 animate-on-scroll delay-400">
              {[
                { icon: <FaLaptopCode size={60} />, title: "Backend Developer", desc: "Scalable & robust systems" },
                { icon: <FaDatabase size={60} />, title: "Database Expert", desc: "SQL, JPA & optimization" },
                { icon: <FaExchangeAlt size={60} />, title: "API Specialist", desc: "RESTful design & integration" },
                { icon: <FaBrain size={60} />, title: "Problem Solver", desc: "Analytical & efficient debugging" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative p-8 rounded-3xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-xl border border-cyan-500/30 hover:border-purple-500/60 transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl hover:shadow-cyan-500/40"
                >
                  <div className="text-cyan-400 mb-6 flex justify-center group-hover:scale-110 transition">{item.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition">{item.title}</h3>
                  <p className="text-gray-400 group-hover:text-gray-200 transition">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 animate-on-scroll">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Technical Skills</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Languages", items: ["Java", "Python", "SQL", "JavaScript"] },
              { title: "Frameworks & Tools", items: ["Spring Boot", "Spring Data JPA", "JDBC", "Hibernate", "Docker", "Git"] },
              { title: "Databases & Testing", items: ["MySQL", "H2", "PostgreSQL", "Postman", "Talend API Tester", "MySQL Workbench"] },
            ].map((category, i) => (
              <div
                key={i}
                className="animate-on-scroll group relative p-10 rounded-3xl bg-gradient-to-br from-gray-900/60 to-purple-900/20 backdrop-blur-2xl border border-purple-500/40 hover:border-cyan-400 transition-all duration-700 hover:-translate-y-6 hover:shadow-2xl hover:shadow-purple-500/50"
              >
                <h3 className="text-3xl font-bold text-cyan-300 mb-8 group-hover:text-purple-300 transition">{category.title}</h3>
                <ul className="space-y-5">
                  {category.items.map((skill, j) => (
                    <li key={j} className="flex items-center text-xl text-gray-300 group-hover:text-white transition-all duration-500 group-hover:translate-x-4">
                      <span className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full mr-4 animate-pulse" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-8 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 animate-on-scroll">
            <span className="bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">Featured Projects</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                title: "AI-Driven Crop Disease Detection",
                desc: "CNN-based model with 98% accuracy detecting crop diseases from leaf images. Provides symptoms, prevention, and fertilizer recommendations.",
                tech: ["Python", "TensorFlow", "PyTorch", "Streamlit"],
                img: "https://global.discourse-cdn.com/streamlit/original/2X/5/52168c314419762e70c0895482ffdbdf4b3d9d80.gif",
                github: "https://github.com/Yogeshwaran1910/crop-detection-.git",
              },
              {
                title: "Hostel Mess Bill Management System",
                desc: "Full backend for hostel mess automation using Spring Boot & Docker. Fixed critical database communication delays in a team of 3.",
                tech: ["Spring Boot", "MySQL", "Docker"],
                img: "https://i.ytimg.com/vi/dcapF0_oHqA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCcMaNdmdTdUStD5n4RBXz31pi9pQ",
                github: "https://github.com/Yogeshwaran1910/Hostel-Management.git",
              },
              {
                title: "JDBC vs JPA Exploration",
                desc: "Deep dive into database operations. Demonstrated how JPA reduces boilerplate by ~60% compared to raw JDBC.",
                tech: ["Spring Boot", "JPA", "JDBC", "H2 DB"],
                img: "https://www.springboottutorial.com/images/spring-initializer-web-h2-devtools-jpa.png",
                github: "https://github.com/Yogeshwaran1910/JDBC-PROJECT.git",
              },
              {
                title: "Spring Boot CRUD Repository",
                desc: "Modular CRUD application showcasing Spring IoC, Dependency Injection, and REST API testing with Postman.",
                tech: ["Spring Boot", "H2 DB", "REST APIs"],
                img: "https://i.sstatic.net/fHbfV.png",
                github: "https://github.com/Yogeshwaran1910/Crud-Operation.git",
              },
            ].map((project, i) => (
              <div
                key={i}
                className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900/70 to-black/60 backdrop-blur-2xl border border-cyan-500/30 hover:border-purple-500/60 transition-all duration-1000 hover:-translate-y-8 hover:shadow-2xl hover:shadow-cyan-500/60 animate-on-scroll"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-80 object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />
                </div>

                <div className="p-10">
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-cyan-300 transition">{project.title}</h3>
                  <p className="text-gray-300 text-lg mb-8 leading-relaxed">{project.desc}</p>

                  <div className="flex flex-wrap gap-4 mb-10">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-5 py-2 bg-gradient-to-r from-cyan-900/50 to-purple-900/50 border border-cyan-700 rounded-full text-cyan-300 text-sm font-medium hover:scale-110 transition"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-8">
                    <a
                      href="#"
                      className="flex items-center text-cyan-300 hover:text-purple-300 font-semibold text-lg transition group-hover:translate-x-3"
                    >
                      Live Demo <FaExternalLinkAlt className="ml-3" />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-300 hover:text-white font-semibold text-lg transition group-hover:translate-x-3"
                    >
                      <FaGithub className="mr-3 text-2xl" /> Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-32 px-8 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-20 animate-on-scroll">
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Education & Achievements</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-on-scroll group relative p-12 rounded-3xl bg-gradient-to-br from-gray-900/60 to-cyan-900/20 backdrop-blur-2xl border border-cyan-500/40 hover:border-purple-500 transition-all duration-700 hover:shadow-2xl hover:shadow-cyan-500/50">
              <div className="flex items-center mb-8">
                <FaGraduationCap className="text-5xl text-cyan-400 mr-6" />
                <h3 className="text-4xl font-bold text-cyan-300">Education</h3>
              </div>
              <div className="space-y-10 text-gray-300">
                <div>
                  <p className="text-cyan-400 font-bold text-lg">Oct 2021 – May 2025</p>
                  <h4 className="text-2xl font-bold text-white mt-3">B.E. Electronics & Communication Engineering</h4>
                  <p className="mt-2">Thanthai Periyar Government Institute of Technology, Vellore • CGPA: 7.00</p>
                </div>
                <div>
                  <p className="text-cyan-400 font-bold text-lg">Jun 2020 – Mar 2021</p>
                  <h4 className="text-2xl font-bold text-white mt-3">Higher Secondary (Biology Group)</h4>
                  <p className="mt-2">Aim Matriculation Higher Secondary School, Arni • 86%</p>
                </div>
              </div>
            </div>

            <div className="animate-on-scroll group relative p-12 rounded-3xl bg-gradient-to-br from-gray-900/60 to-purple-900/20 backdrop-blur-2xl border border-purple-500/40 hover:border-cyan-500 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/50">
              <div className="flex items-center mb-8">
                <FaTrophy className="text-5xl text-purple-400 mr-6" />
                <h3 className="text-4xl font-bold text-purple-300">Achievements</h3>
              </div>
              <div className="space-y-10 text-gray-300">
                <div>
                  <p className="text-purple-400 font-bold text-lg">Apr 2025</p>
                  <h4 className="text-2xl font-bold text-white mt-3">CodeStorm Workshop Organizer</h4>
                  <p className="mt-2">Led hands-on programming workshop for 100+ students. Delivered content and achieved 90% positive feedback.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-8 relative overflow-hidden bg-gradient-to-t from-black to-gray-950">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-600 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-10 animate-on-scroll">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Let's Connect
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-20 max-w-3xl mx-auto animate-on-scroll delay-200">
            Open to new opportunities, collaborations, and exciting projects. Let's build the future together!
          </p>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <a
              href="mailto:yogeshwaranaravindan19@gmail.com"
              className="group relative p-10 rounded-3xl bg-gradient-to-br from-gray-900/70 to-cyan-900/30 backdrop-blur-2xl border border-cyan-500/50 hover:border-cyan-300 transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl hover:shadow-cyan-500/60 animate-on-scroll delay-400"
            >
              <FaEnvelope className="text-6xl text-cyan-400 mx-auto mb-6 group-hover:scale-110 transition" />
              <p className="text-gray-400 uppercase tracking-wider mb-2">Email</p>
              <p className="text-2xl text-white group-hover:text-cyan-300 transition">yogeshwaranaravindan19@gmail.com</p>
            </a>

            <a
              href="tel:+919043197365"
              className="group relative p-10 rounded-3xl bg-gradient-to-br from-gray-900/70 to-purple-900/30 backdrop-blur-2xl border border-purple-500/50 hover:border-purple-300 transition-all duration-700 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-500/60 animate-on-scroll delay-600"
            >
              <FaPhone className="text-6xl text-purple-400 mx-auto mb-6 group-hover:scale-110 transition" />
              <p className="text-gray-400 uppercase tracking-wider mb-2">Phone</p>
              <p className="text-2xl text-white group-hover:text-purple-300 transition">+91 90431 97365</p>
            </a>
          </div>

          <div className="flex justify-center gap-16 animate-on-scroll delay-800">
            <a
              href="https://github.com/Yogeshwaran1910"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-3xl bg-gray-900/50 backdrop-blur-xl hover:bg-cyan-900/30 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-cyan-500/60"
            >
              <FaGithub className="text-7xl text-gray-400 group-hover:text-cyan-400 group-hover:scale-125 transition-all duration-500" />
            </a>
            <a
              href="https://www.linkedin.com/in/yogeshwaran-aravindan-9201a032a/"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-8 rounded-3xl bg-gray-900/50 backdrop-blur-xl hover:bg-purple-900/30 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-500/60"
            >
              <FaLinkedin className="text-7xl text-gray-400 group-hover:text-purple-400 group-hover:scale-125 transition-all duration-500" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-black border-t border-cyan-900/30 text-center">
        <p className="text-gray-400 text-lg">
          © {new Date().getFullYear()} Yogeshwaran A • Crafted with{' '}
          <span className="text-cyan-400 font-bold">React</span> &{' '}
          <span className="text-purple-400 font-bold">Tailwind CSS</span>
        </p>
      </footer>
    </>
  );
}

export default App;
