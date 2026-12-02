import socialLinks from "../../data/socialLinks";

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            {...(item.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="p-2.5 rounded-xl bg-gray-900/90 border border-gray-800 text-gray-300 hover:text-white hover:border-pink-500/70 hover:-translate-y-0.5 transition-all duration-200"
          >
            <Icon className="text-lg" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
