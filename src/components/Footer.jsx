import {
    FaChessKing,
    FaGithub,
    FaLinkedin,
    FaXTwitter,
  } from "react-icons/fa6";
  
  export default function Footer() {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };
  
    return (
      <footer className="relative bg-transparent border-t border-white/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-16">
  
          <div className="grid lg:grid-cols-4 gap-10">
  
            {/* Logo */}
            <div>
              <div className="flex items-center gap-3">
                <FaChessKing className="text-indigo-400 text-3xl" />
  
                <h2 className="text-3xl font-bold">
                  XLChess
                </h2>
              </div>
  
              <p className="mt-5 text-gray-400 leading-7">
                Improve your chess through AI-powered analysis,
                interactive lessons, tactical puzzles and live practice.
              </p>
            </div>
  
            {/* Navigation */}
            <div>
              <h3 className="font-bold text-xl mb-5">
                Navigation
              </h3>
  
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#home" className="hover:text-white transition">
                    Home
                  </a>
                </li>
  
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
  
                <li>
                  <a href="#play" className="hover:text-white transition">
                    Play
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Resources */}
            <div>
              <h3 className="font-bold text-xl mb-5">
                Resources
              </h3>
  
              <ul className="space-y-3 text-gray-400">
                <li>
                  <a href="#puzzles" className="hover:text-white transition">
                    Puzzles
                  </a>
                </li>
  
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
  
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
  
            {/* Social */}
            <div>
              <h3 className="font-bold text-xl mb-5">
                Follow Me
              </h3>
  
              <div className="flex gap-4">
  
                <a
                  href="https://github.com/SaloniGupta6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                  <FaGithub size={22} />
                </a>
  
                <a
                  href="https://www.linkedin.com/in/saloni-gupta-868597249/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                  <FaLinkedin size={22} />
                </a>
  
                <a
                  href="https://x.com/gsaloni567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-white/5 hover:bg-indigo-600 transition flex items-center justify-center"
                >
                  <FaXTwitter size={22} />
                </a>
  
              </div>
  
              <button
                onClick={scrollToTop}
                className="mt-8 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition px-6 py-3 font-semibold"
              >
                Back to Top ↑
              </button>
            </div>
  
          </div>
  
          <div className="mt-14 border-t border-white/10 pt-8 text-center text-gray-500">
            © 2026 XLChess. All Rights Reserved.
          </div>
  
        </div>
      </footer>
    );
  }