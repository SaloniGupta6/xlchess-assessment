import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { useState } from "react";

const links = [
  "Play",
  "Puzzles",
  "Contact",
];

export default function MobileMenu() {

  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">

      <button
        onClick={() => setOpen(!open)}
        className="text-white text-3xl"
      >
        {open ? <HiX /> : <HiOutlineMenuAlt3 />}
      </button>

      <AnimatePresence>

        {open && (

          <motion.div

            initial={{
              opacity: 0,
              y: -20,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -20,
            }}

            className="absolute left-5 right-5 top-24 rounded-3xl bg-[#14193B]/95 backdrop-blur-2xl border border-white/10 p-8"

          >

            {links.map((item) => (

              <div
                key={item}
                className="py-4 border-b border-white/10 text-gray-300"
              >
                {item}
              </div>

            ))}

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  );
}