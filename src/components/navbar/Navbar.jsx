import NavLinks from "./NavLinks";
import logo from "../../assets/images/logo.png";

const Navbar = () => {
  return (
    <header className="w-full absolute top-0 left-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">

        {/* Logo */}
        <img
          src={logo}
          alt="XLChess Logo"
          className="h-12 w-auto"
        />

        {/* Navigation */}
        <NavLinks />

        {/* CTA */}
        <button
          className="hidden md:block px-6 py-3 rounded-xl
          bg-[#6F6DFF]
          hover:bg-[#7B7AFF]
          transition-all
          duration-300
          font-semibold"
        >
          Play Now
        </button>

      </nav>
    </header>
  );
};

export default Navbar;