import { FaGraduationCap } from "react-icons/fa";
import { FiAward, FiCalendar } from "react-icons/fi";
import EducationData from "./EducationData";

const Education = () => {
  return (
    <section
      id="education"
      className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 flex flex-col gap-10"
    >
      {/* Section Header */}
      <div className="w-full flex sm:pl-6 lg:pl-12 xl:pl-0 items-center">
        <div className="p-0.5 rounded-sm bg-gradient-to-r from-pink-500 to-indigo-700">
          <div className="bg-gradient-to-r p-2 px-4 rounded-sm from-gray-950 to-gray-900 font-medium text-white">
            Education
          </div>
        </div>
        <span className="block w-32 sm:w-44 h-0.5 bg-gradient-to-r from-indigo-700 to-pink-500 rounded-r-lg mt-1" />
      </div>

      {/* Timeline Content */}
      <div className="relative sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="relative border-l-2 border-gray-800 ml-3 sm:ml-4 pl-6 sm:pl-8 flex flex-col gap-8">
          {EducationData.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline node */}
              <span className="absolute -left-[35px] sm:-left-[43px] top-6 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 ring-4 ring-black transition-transform duration-300 group-hover:scale-110" />

              {/* Card */}
              <div className="rounded-2xl p-[1px] bg-gradient-to-r from-gray-800 via-gray-800 to-gray-800 group-hover:from-pink-500/70 group-hover:via-purple-500/70 group-hover:to-indigo-600/70 transition-all duration-300">
                <div className="rounded-[15px] bg-gradient-to-b from-gray-900 to-gray-950 p-5 sm:p-6 flex flex-col gap-4 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-500">
                      {item.degree}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-300">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800/80 border border-gray-700/80">
                        <FiCalendar className="text-pink-400" />
                        {item.duration}
                      </span>
                      {item.grade && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-800/80 border border-gray-700/80 text-indigo-200">
                          <FiAward className="text-indigo-400" />
                          {item.grade}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-gray-200">
                    <FaGraduationCap className="text-pink-400 text-lg shrink-0" />
                    <span>{item.institution}</span>
                  </p>

                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    {item.description}
                  </p>

                  {item.highlights?.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {item.highlights.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 text-xs font-medium text-indigo-200 bg-gray-800/80 border border-gray-700/80 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accent Line */}
      <div className="w-full flex justify-end sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="w-20 sm:w-24 md:w-32 lg:w-1/2 h-0.5 bg-gradient-to-r from-pink-500 to-indigo-700 rounded-full shadow-md" />
      </div>
    </section>
  );
};

export default Education;
