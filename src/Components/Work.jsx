export default function Work() {
  return (
    <section className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 flex flex-col gap-8">
      {/* Section Header */}
      <div className="w-full flex sm:pl-6 lg:pl-12 xl:pl-0 items-center">
        <div className="p-0.5 rounded-sm bg-gradient-to-r from-pink-500 to-indigo-700">
          <div className="bg-gradient-to-r p-2 px-4 rounded-sm from-gray-950 to-gray-900 font-medium text-white">
            Projects
          </div>
        </div>
        <span className="block w-32 sm:w-44 h-0.5 bg-gradient-to-r from-indigo-700 to-pink-500 rounded-r-lg mt-1" />
      </div>

      {/* Content */}
      <div className="w-full sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="relative pl-5 sm:pl-7 border-gray-800 flex flex-col gap-5">
          {/* <span className="absolute -left-[2px] top-0 w-0.5 h-16 bg-gradient-to-b from-pink-500 to-indigo-600 rounded-full" /> */}

          <p className="text-base sm:text-xl md:text-2xl font-light text-gray-300 leading-relaxed">
            I&apos;ve highlighted my experience using cutting-edge frontend
            technologies to{" "}
            <span className="font-semibold text-white">
              create dynamic, responsive web applications
            </span>{" "}
            in this section. Each entry demonstrates my ability to develop
            user-focused solutions using{" "}
            <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-indigo-400">
              React.js, JavaScript, Tailwind CSS, and other technologies
            </span>{" "}
            whether they are part of collaborative work, personal projects, or
            freelance work.
          </p>

          <p className="text-base sm:text-xl md:text-2xl font-light text-gray-400 leading-relaxed">
            My objective is to use these technologies to create smooth and
            captivating experiences while constantly trying to stay ahead of the
            curve in the rapidly changing field of web development.
          </p>
        </div>
      </div>

      {/* Accent Line */}
      <div className="w-full flex justify-end sm:pl-6 lg:pl-12 xl:pl-0">
        <div className="w-20 sm:w-24 md:w-32 lg:w-1/2 h-0.5 bg-gradient-to-r from-pink-500 to-indigo-700 rounded-full shadow-md" />
      </div>
    </section>
  );
}
