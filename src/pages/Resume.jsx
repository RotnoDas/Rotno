import { Link } from 'react-router-dom';
import { FaArrowLeft, FaEnvelope, FaLinkedin, FaGithub, FaPhoneAlt, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { useEffect } from 'react';

const Resume = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 py-12 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-brand-600 hover:text-brand-700 font-medium transition-colors">
            <FaArrowLeft className="mr-2" /> Back to Home
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden print:shadow-none print:border-none">
          {/* Header */}
          <div className="bg-brand-900 text-white p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Rotno Chandra Das</h1>
            <h2 className="text-xl md:text-2xl text-brand-200 font-medium mb-6">Junior Front End Developer</h2>
            
            <div className="flex flex-wrap gap-y-3 gap-x-6 text-sm text-brand-50">
              <span className="flex items-center gap-2"><FaMapMarkerAlt /> Bogura, Rajshahi 5800, Bangladesh</span>
              <span className="flex items-center gap-2"><FaPhoneAlt /> +880 1757 411794</span>
              <a href="mailto:rotnodas1234@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors"><FaEnvelope /> rotnodas1234@gmail.com</a>
              <a href="https://www.linkedin.com/in/rotno-chandra-das/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors"><FaLinkedin /> LinkedIn</a>
              <a href="https://github.com/RotnoDas" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors"><FaGithub /> GitHub</a>
              <span className="flex items-center gap-2"><FaCalendarAlt /> DOB: 10-11-2002</span>
            </div>
          </div>

          <div className="p-8 md:p-12 space-y-10">
            {/* Professional Summary */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Professional Summary</h3>
              <p className="text-gray-700 leading-relaxed text-justify">
                Analytical Frontend Developer passionate about turning complex logic into seamless digital experiences with Next.js, React, and modern JavaScript. I am seeking an entry-level position to apply my solid understanding of software engineering principles and provide real value by delivering fast, accessible and SEO-friendly software. My ultimate goal is to develop with a progressive engineering team and provide stable production-ready code on a regular basis.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Experience</h3>
              <div className="mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h4 className="text-xl font-bold text-gray-800">Internship</h4>
                  <span className="text-brand-600 font-semibold whitespace-nowrap">April 2025 – July 2025</span>
                </div>
                <div className="text-lg text-gray-600 font-medium mb-3">CodeAlpha – Lucknow, Uttar Pradesh</div>
                <ul className="list-disc list-outside ml-5 text-gray-700 space-y-2">
                  <li>Gained experience, exposure, and knowledge of career-specific procedures and systems.</li>
                  <li>Developed strong organizational and time management skills by completing multiple tasks simultaneously.</li>
                  <li>Demonstrated ability to take initiative and work independently on assigned projects.</li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Education</h3>
              <div>
                <h4 className="text-xl font-bold text-gray-800">B.Sc. Engineering : Computer Science and Engineering Candidate</h4>
                <div className="text-lg text-gray-600 font-medium mb-2">Pabna University of Science and Technology – Pabna</div>
                <p className="text-gray-700">
                  <span className="font-semibold text-gray-900">Relevant Coursework:</span> Data Structures, Algorithms, Database Management Systems (DBMS), Systems Analysis, Software Engineering.
                </p>
              </div>
            </section>

            {/* Skills */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Skills</h3>
              <div className="grid sm:grid-cols-2 gap-4 text-gray-700">
                <div>
                  <span className="font-bold text-gray-900 block mb-1">Frontend</span>
                  HTML5, CSS3, JavaScript (ES6+), React, Tailwind CSS
                </div>
                <div>
                  <span className="font-bold text-gray-900 block mb-1">Programming</span>
                  JavaScript, C, C++, Python
                </div>
                <div>
                  <span className="font-bold text-gray-900 block mb-1">Backend & Databases</span>
                  Node.js, Express.js
                </div>
                <div>
                  <span className="font-bold text-gray-900 block mb-1">Tools & Methodologies</span>
                  Git, GitHub, Figma
                </div>
              </div>
            </section>

            {/* Technical Projects */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Technical Projects</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <h4 className="text-xl font-bold text-gray-800">GitHub Issues Tracker</h4>
                    <span className="text-gray-400">|</span>
                    <span className="text-brand-600 font-medium">JavaScript, Tailwind CSS</span>
                    <a href="https://git-hub-issues-tracker-one.vercel.app/" target="_blank" rel="noreferrer" className="ml-auto text-sm bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-semibold hover:bg-brand-100 transition-colors">Live Site</a>
                  </div>
                  <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                    <li>Developed a fully functional frontend application utilizing modular JavaScript architecture to retrieve, track, and manage repository issues.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <h4 className="text-xl font-bold text-gray-800">Interactive Job Application Tracker</h4>
                    <span className="text-gray-400">|</span>
                    <span className="text-brand-600 font-medium">Vanilla JavaScript, HTML, CSS</span>
                    <a href="https://job-tracker-b.netlify.app/" target="_blank" rel="noreferrer" className="ml-auto text-sm bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-semibold hover:bg-brand-100 transition-colors">Live Site</a>
                  </div>
                  <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                    <li>Engineered a state-driven dashboard application featuring dynamic counters to monitor application statuses in real time.</li>
                    <li>Implemented strict DOM manipulation and clean business logic utilizing pure Vanilla JavaScript, completely independently of frontend frameworks.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <h4 className="text-xl font-bold text-gray-800">Simple App Store</h4>
                    <span className="text-gray-400">|</span>
                    <span className="text-brand-600 font-medium">React, Tailwind CSS</span>
                    <a href="https://simple-app-store-tawny.vercel.app/" target="_blank" rel="noreferrer" className="ml-auto text-sm bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-semibold hover:bg-brand-100 transition-colors">Live Site</a>
                  </div>
                  <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                    <li>Engineered a web application simulating a digital app store, focusing on clean layout and smooth user navigation.</li>
                    <li>Styled customized, responsive components from scratch using Tailwind CSS to highlight application details and imagery.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-2 mb-2">
                    <h4 className="text-xl font-bold text-gray-800">Keen Keeper</h4>
                    <span className="text-gray-400">|</span>
                    <span className="text-brand-600 font-medium">React, React Router, Tailwind CSS</span>
                    <a href="https://keen-keeper-theta-sooty.vercel.app/" target="_blank" rel="noreferrer" className="ml-auto text-sm bg-brand-50 text-brand-700 px-3 py-1 rounded-full font-semibold hover:bg-brand-100 transition-colors">Live Site</a>
                  </div>
                  <ul className="list-disc list-outside ml-5 text-gray-700 space-y-1">
                    <li>Log calls, texts, and video interactions and view a chronological activity feed.</li>
                    <li>Visualize interaction types and counts with an interactive pie chart on the Stats page.</li>
                    <li>Browse friends, view details, quick check-ins, and retain metadata (tags, status, goals).</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Languages */}
            <section>
              <h3 className="text-2xl font-bold text-gray-900 border-b-2 border-brand-500 pb-2 mb-4 uppercase tracking-wider text-sm">Languages</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li><span className="font-bold text-gray-900">English</span> – Conversational</li>
                <li><span className="font-bold text-gray-900">Bengali</span> – Native</li>
              </ul>
            </section>

          </div>
          
          <div className="bg-slate-50 border-t border-gray-100 p-6 text-center text-gray-500 text-sm print:hidden">
             To print this resume, use your browser's print dialog (Ctrl+P / Cmd+P).
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
