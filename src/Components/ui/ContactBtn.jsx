import { FiDownload } from "react-icons/fi";

const ContactBtn = () => {
  return (
    <div className="w-full md:w-auto p-[1px] rounded-xl bg-gradient-to-r from-pink-500 to-indigo-600 hover:shadow-[0_0_20px_-5px_rgba(236,72,153,0.6)] transition-shadow duration-200">
      <button
        type="button"
        className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap bg-gradient-to-r from-gray-950 to-gray-900 hover:from-gray-900 hover:to-gray-800 px-4 py-2 rounded-[11px] text-sm font-medium text-white transition-all duration-200"
      >
        <span>Get Resume</span>
        <FiDownload className="text-pink-400 text-sm" />
      </button>
    </div>
  );
};

export default ContactBtn;
