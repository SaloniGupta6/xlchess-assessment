const links = [
    { name: "Play", href: "#play" },
    { name: "Learn", href: "#learn" },
    { name: "Puzzles", href: "#puzzles" },
    { name: "Contact", href: "#contact" },
  ];
  
  const NavLinks = () => {
    return (
      <ul className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors duration-300 font-medium"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    );
  };
  
  export default NavLinks;