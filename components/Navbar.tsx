export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="text-lg font-semibold tracking-tight flex items-center gap-1">
          <span className="text-white">Tandra Debarati</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500 font-semibold">Shome</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
