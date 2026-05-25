import { FaLinkedinIn, FaGithubAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <span className="text-2xl font-bold tracking-tight text-white mb-2 block">Rotno Das</span>
          <p className="text-gray-400 text-sm">Junior Frontend Developer</p>
        </div>

        <div className="flex gap-4 mb-6 md:mb-0">
          <a href="https://www.linkedin.com/in/rotno-chandra-das/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-colors">
            <FaLinkedinIn />
          </a>
          <a href="https://github.com/RotnoDas" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-600 hover:text-white transition-colors">
            <FaGithubAlt />
          </a>
        </div>

        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Rotno Chandra Das. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
