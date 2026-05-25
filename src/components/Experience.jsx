import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Experience Column */}
          <div>
            <div className="flex items-center mb-8">
              <FaBriefcase className="text-brand-500 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Experience</h2>
            </div>
            
            <div className="relative border-l-2 border-brand-200 ml-4 pl-8 pb-8">
              <div className="absolute w-4 h-4 bg-brand-500 rounded-full -left-[9px] top-1"></div>
              <div className="bg-slate-50 p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-800">Internship</h3>
                  <span className="text-brand-600 font-medium text-sm bg-brand-100 px-3 py-1 rounded-full w-max mt-2 sm:mt-0">April 2025 - July 2025</span>
                </div>
                <h4 className="text-lg font-medium text-gray-600 mb-4">CodeAlpha - Lucknow, Uttar Pradesh</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Gained experience, exposure, and knowledge of career-specific procedures and systems.</li>
                  <li>Developed strong organizational and time management skills by completing multiple tasks simultaneously.</li>
                  <li>Demonstrated ability to take initiative and work independently on assigned projects.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center mb-8">
              <FaGraduationCap className="text-brand-500 text-3xl mr-4" />
              <h2 className="text-3xl font-bold text-gray-900">Education</h2>
            </div>

            <div className="relative border-l-2 border-brand-200 ml-4 pl-8 pb-8">
              <div className="absolute w-4 h-4 bg-brand-500 rounded-full -left-[9px] top-1"></div>
              <div className="bg-slate-50 p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">B.Sc. Engineering : Computer Science and Engineering</h3>
                <h4 className="text-lg font-medium text-gray-600 mb-4">Pabna University of Science and Technology - Pabna</h4>
                <p className="text-gray-600">
                  <strong>Relevant Coursework:</strong> Data Structures, Algorithms, Database Management Systems (DBMS), Systems Analysis, Software Engineering.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Experience;
