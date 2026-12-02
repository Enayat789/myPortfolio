import NavRoutes from "./NavRoutes";
import ContactBtn from "../ui/ContactBtn";

const NavDesktop = () => {
  return (
    <div className="hidden md:flex items-center gap-6 lg:gap-8">
      <ul className="flex items-center gap-6 lg:gap-8">
        {NavRoutes.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="group relative py-1 text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
            >
              {link.title}
              <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 bg-gradient-to-r from-pink-500 to-indigo-600 rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>
      <ContactBtn />
    </div>
  );
};

export default NavDesktop;
