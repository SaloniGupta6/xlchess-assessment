import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  FaChessKnight,
  FaBars,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

const links = [
  {
    name: "Play",
    href: "#home",
  },

  {
    name: "Puzzles",
    href: "#puzzles",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Play");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (href, name) => {
    setActive(name);
    setOpen(false);

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A1030]/70 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-24 px-6 lg:px-10 flex items-center justify-between">

          {/* Logo */}

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => handleNavigate("#home", "Play")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
              <FaChessKnight size={24} />
            </div>

            <div className="text-left">
              <h1 className="text-2xl font-bold">
                XLChess
              </h1>

              <p className="text-sm text-gray-400">
                Excel at Chess
              </p>
            </div>
          </motion.button>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-10">

            {links.map((link) => (

              <motion.li
                key={link.name}
                whileHover={{ y: -3 }}
                className="relative"
              >
                <button
                  onClick={() =>
                    handleNavigate(link.href, link.name)
                  }
                  className={`cursor-pointer ${
                    active === link.name
                      ? "text-white"
                      : "text-gray-300"
                  }`}
                >
                  {link.name}
                </button>

                {active === link.name && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-3 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-indigo-400 to-violet-500"
                  />
                )}
              </motion.li>

            ))}

          </ul>

          {/* Play Now */}

          <motion.button
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            onClick={() =>
              handleNavigate("#play", "Play")
            }
            className="hidden lg:flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600"
          >
            Play Now

            <motion.div
              animate={{
                x: [0, 5, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.3,
              }}
            >
              <FaArrowRight />
            </motion.div>
          </motion.button>

          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            {open ? (
              <FaTimes size={24} />
            ) : (
              <FaBars size={24} />
            )}
          </button>

        </div>
      </motion.nav>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="fixed top-24 left-4 right-4 bg-[#11173B]/95 backdrop-blur-xl rounded-3xl border border-white/10 z-40"
          >

            {links.map((link) => (

              <button
                key={link.name}
                onClick={() =>
                  handleNavigate(link.href, link.name)
                }
                className="w-full text-left px-8 py-5 border-b border-white/10"
              >
                {link.name}
              </button>

            ))}

            <button
              onClick={() =>
                handleNavigate("#play", "Play")
              }
              className="m-6 w-[calc(100%-3rem)] py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600"
            >
              Play Now
            </button>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}