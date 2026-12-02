import NavDesktop from "./Navbar/NavDesktop";
import NavMobile from "./Navbar/NavMobile";

export default function Navbar() {
  return (
    <header className="sticky top-3 z-50 w-full max-w-6xl mx-auto px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="relative w-full flex justify-between items-center px-5 sm:px-7 py-3 rounded-2xl"
      >
        {/* Glassmorphic background as a sibling so fixed mobile backdrop stays viewport-wide */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-2xl bg-gray-950/80 backdrop-blur-md border border-gray-800/90 shadow-lg shadow-black/40"
        />

        {/* Logo */}
        <a
          href="#home"
          className="cursor-pointer text-xl sm:text-2xl font-serif font-bold italic bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-500 hover:opacity-90 transition-opacity"
        >
          ENAYAT
        </a>

        {/* Desktop Navlinks */}
        <NavDesktop />

        {/* Mobile Menu */}
        <NavMobile />
      </nav>
    </header>
  );
}
