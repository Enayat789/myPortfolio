import { useEffect, useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import NavRoutes from "./NavRoutes";
import ContactBtn from "../ui/ContactBtn";

const NavMobile = () => {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden flex items-center">
      {/* Mobile Menu Toggle */}
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        onClick={() => setOpen((prev) => !prev)}
        className="relative z-50 p-2 rounded-xl bg-gray-900/90 border border-gray-800 text-gray-200 hover:text-white hover:border-pink-500/60 transition-colors duration-200"
      >
        {isOpen ? <IoClose size={22} /> : <GiHamburgerMenu size={22} />}
      </button>

      {/* Mobile Dropdown & Backdrop */}
      {isOpen && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl p-[1px] bg-gradient-to-r from-pink-500/50 via-purple-500/40 to-indigo-600/50 shadow-2xl">
            <div className="rounded-[15px] bg-gray-950/95 p-5 flex flex-col gap-2">
              {NavRoutes.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-base font-medium text-gray-200 hover:text-white hover:bg-gray-900/90 transition-colors duration-200"
                >
                  {link.title}
                </a>
              ))}

              <div className="pt-3 mt-1 border-t border-gray-800/80 flex justify-stretch">
                <ContactBtn />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NavMobile;
