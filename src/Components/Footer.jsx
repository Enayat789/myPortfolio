import { FiArrowUp } from "react-icons/fi";
import NavRoutes from "./Navbar/NavRoutes";
import SocialLinks from "./ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="w-full mt-16 border-t border-gray-800/80 bg-gradient-to-b from-gray-950 to-black relative">
      {/* Top gradient accent line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-pink-500/60 to-transparent" />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <a
              href="#home"
              className="w-fit text-2xl font-serif font-bold italic bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-indigo-500"
            >
              ENAYAT
            </a>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Front-end developer crafting responsive, user-focused web
              applications with React, JavaScript, and Tailwind CSS.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200">
              Quick Links
            </h3>
            <ul className="flex flex-wrap md:flex-col gap-x-6 gap-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="#home"
                  className="hover:text-pink-400 transition-colors duration-200"
                >
                  Home
                </a>
              </li>
              {NavRoutes.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="hover:text-pink-400 transition-colors duration-200"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Back to top */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-200">
              Connect
            </h3>
            <SocialLinks />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Enayatullah. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 text-gray-300 hover:text-white hover:border-indigo-500/70 transition-colors duration-200"
          >
            <span>Back to top</span>
            <FiArrowUp className="text-sm text-pink-400" />
          </a>
        </div>
      </div>
    </footer>
  );
}
