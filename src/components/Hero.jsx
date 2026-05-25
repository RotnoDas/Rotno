import { FiDownload, FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { FaLinkedinIn, FaGithubAlt, FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center bg-white overflow-hidden py-20 lg:py-0">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-brand-50/50 skew-x-12 transform origin-top-right -z-10"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-48 -right-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-24 left-48 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" style={{ animationDelay: '4s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-semibold tracking-wider text-brand-700 bg-brand-100/80 backdrop-blur-sm rounded-full shadow-sm border border-brand-200/50">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500"></span>
              </span>
              Available for Hire
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
              Crafting Digital <br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">
                Experiences
              </span>
            </h1>
            
            <h2 className="text-2xl lg:text-3xl font-medium text-gray-700 mb-6 flex items-center justify-center lg:justify-start gap-3">
              I'm <span className="font-bold text-gray-900">Rotno Das</span>
              <span className="w-12 h-1 bg-brand-500 rounded-full hidden sm:block"></span>
            </h2>
            
            <p className="text-gray-600 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              An analytical Frontend Developer passionate about turning complex logic into seamless, high-performance web applications using modern JavaScript and React.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Link to="/resume" className="group flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                <FiEye className="w-5 h-5 group-hover:animate-pulse" /> 
                See Resume
              </Link>
              <a href="#projects" className="group flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-4 rounded-full font-medium transition-all duration-300 hover:border-gray-300">
                View My Work
                <FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Connect:</span>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/rotno-chandra-das/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-600 transition-colors transform hover:scale-110">
                  <FaLinkedinIn className="w-6 h-6" />
                </a>
                <a href="https://github.com/RotnoDas" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors transform hover:scale-110">
                  <FaGithubAlt className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex-1 relative z-10 lg:pl-12 w-full max-w-md lg:max-w-none mt-12 lg:mt-0">
            <div className="relative">
              {/* Decorative elements behind image */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-600 rounded-[2.5rem] transform rotate-3 scale-105 opacity-20 blur-xl"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-indigo-600 rounded-[2.5rem] transform -rotate-3 transition-transform duration-500 hover:rotate-0"></div>
              
              <div className="relative group mx-auto w-full max-w-sm">
                {/* Glowing background blob */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-brand-400 to-indigo-500 rounded-[3rem] opacity-30 group-hover:opacity-50 blur-xl transition duration-700"></div>
                
                {/* Offset decorative box */}
                <div className="absolute inset-0 border-2 border-brand-200 rounded-[2.5rem] transform translate-x-4 translate-y-4 -z-10 bg-white transition-all duration-500 group-hover:translate-x-6 group-hover:translate-y-6 group-hover:border-brand-300"></div>
                
                {/* Main image container */}
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-3 border border-white transform transition-all duration-500 group-hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/10 to-transparent mix-blend-overlay z-10 pointer-events-none rounded-[2rem]"></div>
                  <img 
                    src="/corporate_profile.png" 
                    alt="Rotno Chandra Das" 
                    className="w-full h-auto rounded-[2rem] object-cover transform transition duration-700 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -left-6 sm:-left-12 top-1/4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 font-bold">1+</div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Years of</p>
                    <p className="text-sm font-bold text-gray-900">Experience</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 sm:-right-12 bottom-1/4 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-100 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">10+</div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Projects</p>
                    <p className="text-sm font-bold text-gray-900">Completed</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
