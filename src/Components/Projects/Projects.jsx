import { FiExternalLink, FiGithub } from "react-icons/fi";
import ProjectsData from "./ProjectsData";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 flex flex-wrap items-stretch justify-center gap-8"
    >
      {ProjectsData.map((data, index) => (
        <div
          key={index}
          className="group relative overflow-hidden w-full md:w-[calc(50%-1rem)] xl:w-[calc(33.333%-1.5rem)] max-w-md rounded-2xl p-[2px] flex bg-gray-800/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_30px_-10px_rgba(236,72,153,0.4)]"
        >
          {/* spin div */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-56 h-[250%] animate-border-spin bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* inner main div */}
          <div className="relative z-10 w-full h-full p-5 flex flex-col justify-between gap-5 bg-gradient-to-b from-gray-900 to-gray-950 rounded-[14px]">
            {/* image */}
            <a
              href={data.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full aspect-video overflow-hidden rounded-xl border border-gray-800 bg-gray-950"
            >
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            {/* title and description */}
            <div className="flex flex-col gap-2 text-left flex-1">
              <h2 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-500">
                {data.name}
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                {data.about}
              </p>
            </div>

            {/* languages used */}
            <div className="flex flex-wrap items-center gap-2">
              {data.languages?.map((lang, langIndex) => (
                <span
                  key={langIndex}
                  className="px-3 py-1 text-xs font-medium tracking-wide text-indigo-200 bg-gray-800/80 border border-gray-700/80 rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>

            {/* DEMO and SOURCE buttons */}
            <div className="w-full flex items-center gap-3 pt-1">
              <a
                href={data.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 shadow-lg shadow-pink-500/20 transition-all duration-200"
              >
                <span>{data.btn[0]}</span>
                <FiExternalLink className="text-base" />
              </a>
              <a
                href={data.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-gray-100 bg-gray-900 hover:bg-gray-800 border border-gray-700 hover:border-indigo-500 transition-all duration-200"
              >
                <FiGithub className="text-base" />
                <span>{data.btn[1]}</span>
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Projects;
