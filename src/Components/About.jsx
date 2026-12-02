import { FiCode, FiLayers, FiZap } from "react-icons/fi";

const highlights = [
  {
    icon: FiCode,
    label: "Core Expertise",
    value: "JavaScript & React.js",
  },
  {
    icon: FiLayers,
    label: "Focus Area",
    value: "Frontend Web Apps",
  },
  {
    icon: FiZap,
    label: "Approach",
    value: "Fast Learner & Builder",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 flex flex-col gap-8"
    >
      {/* Section Header */}
      <div className="w-full flex sm:pl-6 lg:pl-12 xl:pl-0 items-center">
        <div className="p-0.5 rounded-sm bg-gradient-to-r from-pink-500 to-indigo-700">
          <div className="bg-gradient-to-r p-2 px-4 rounded-sm from-gray-950 to-gray-900 font-medium text-white">
            About Me
          </div>
        </div>
        <span className="block w-32 sm:w-44 h-0.5 bg-gradient-to-r from-indigo-700 to-pink-500 rounded-r-lg mt-1" />
      </div>

      {/* Content Card */}
      <div className="w-full sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="rounded-2xl p-[1px] bg-gradient-to-r from-gray-800 via-pink-500/30 to-indigo-600/30">
          <div className="rounded-[15px] bg-gradient-to-b from-gray-900 to-gray-950 p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-base sm:text-lg md:text-xl font-light text-gray-300 leading-relaxed">
                I&apos;m{" "}
                <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-indigo-400">
                  Enayatullah
                </span>
                , a self-motivated and adaptable{" "}
                <span className="font-semibold text-white">
                  frontend developer
                </span>{" "}
                focused on building responsive, modern web applications.{" "}
                <span className="font-semibold text-white">JavaScript</span> is
                my primary area of expertise, forming the foundation of the
                effective, user-centered applications I build.
              </p>

              <p className="text-base sm:text-lg md:text-xl font-light text-gray-400 leading-relaxed">
                I enjoy tackling challenging problems to deliver practical,
                approachable, and intuitive web experiences. My quick learning
                ability and proactive approach to new technologies allow me to
                adopt diverse tools and frameworks seamlessly, and I&apos;m
                actively seeking opportunities to apply my skills and grow
                further.
              </p>
            </div>

            {/* Highlight Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-800/80">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-900/70 border border-gray-800 hover:border-pink-500/50 transition-colors duration-200"
                  >
                    <div className="p-2.5 rounded-lg bg-gradient-to-br from-pink-500/15 to-indigo-600/15 border border-pink-500/20 text-pink-400 shrink-0">
                      <Icon className="text-lg" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs uppercase tracking-wider text-gray-400">
                        {item.label}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-gray-100">
                        {item.value}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Accent Line */}
      <div className="w-full flex justify-end sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="w-20 sm:w-24 md:w-32 lg:w-1/2 h-0.5 bg-gradient-to-r from-pink-500 to-indigo-700 rounded-full shadow-md" />
      </div>
    </section>
  );
}
