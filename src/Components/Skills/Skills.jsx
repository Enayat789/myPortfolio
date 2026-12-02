import mySkills from "./SkillsData";

const Skills = () => {
  return (
    <section
      id="skills"
      className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 flex flex-col gap-10"
    >
      {/* Section Header */}
      <div className="w-full flex sm:pl-6 lg:pl-12 xl:pl-0 items-center justify-between gap-4">
        <div className="flex items-center">
          <div className="p-0.5 rounded-sm bg-gradient-to-r from-pink-500 to-indigo-700">
            <div className="bg-gradient-to-r p-2 px-4 rounded-sm from-gray-950 to-gray-900 font-medium text-white">
              My Skills
            </div>
          </div>
          <span className="block w-28 sm:w-44 h-0.5 bg-gradient-to-r from-indigo-700 to-pink-500 rounded-r-lg mt-1" />
        </div>

      </div>

      {/* Marquee Track */}
      <div className="relative w-full sm:pl-6 lg:pl-12 xl:pl-0">
        {/* Ambient background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-1/2 -translate-y-1/2 h-28 rounded-full bg-gradient-to-r from-pink-500/10 via-purple-500/15 to-indigo-600/10 blur-3xl"
        />

        <div className="group relative w-full overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max items-center animate-scroll group-hover:[animation-play-state:paused]">
            {mySkills.concat(mySkills).map((skill, index) => (
              <div key={`${skill.name}-${index}`} className="px-3 sm:px-4">
                <div className="group/card w-32 sm:w-36 rounded-2xl p-[1px] bg-gradient-to-b from-gray-800 to-gray-900 hover:from-pink-500/70 hover:via-purple-500/60 hover:to-indigo-600/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_25px_-10px_rgba(236,72,153,0.4)]">
                  <div className="rounded-[15px] bg-gradient-to-b from-gray-900/95 to-gray-950 px-4 py-5 flex flex-col items-center justify-center gap-3">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gray-900/90 border border-gray-800/80 flex items-center justify-center p-2.5 transition-transform duration-300 group-hover/card:scale-110">
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-gray-200 group-hover/card:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accent Line */}
      <div className="w-full flex justify-end sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="w-20 sm:w-24 md:w-32 lg:w-1/2 h-0.5 bg-gradient-to-r from-pink-500 to-indigo-700 rounded-full shadow-md" />
      </div>
    </section>
  );
};

export default Skills;
