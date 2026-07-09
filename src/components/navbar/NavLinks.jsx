import { motion } from "framer-motion";

const links = [
  {
    name: "Play",
    href: "#play",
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

export default function NavLinks() {
  return (
    <div className="hidden lg:flex items-center gap-10">

      {links.map((item) => (

        <motion.a
          key={item.name}
          href={item.href}
          whileHover={{ y: -2 }}
          className="relative group text-gray-300 font-medium transition"
        >

          {item.name}

          <span
            className="
            absolute
            left-0
            -bottom-2
            h-[2px]
            w-0
            bg-gradient-to-r
            from-indigo-400
            to-violet-500
            transition-all
            duration-300
            group-hover:w-full
            "
          />

        </motion.a>

      ))}

    </div>
  );
}