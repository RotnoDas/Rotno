import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../components/Projects';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft } from 'react-icons/fa';
import { useEffect } from 'react';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Project Not Found</h2>
        <Link to="/" className="btn btn-primary">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/#projects" className="inline-flex items-center text-brand-600 hover:text-brand-700 font-medium mb-8 transition-colors">
          <FaArrowLeft className="mr-2" /> Back to Projects
        </Link>
        
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          <div className="h-64 md:h-96 w-full relative">
            <img 
              src={project.image} 
              alt={project.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent flex items-end">
              <div className="p-8 md:p-12">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{project.name}</h1>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="px-4 py-1.5 bg-white/20 backdrop-blur-md text-white rounded-full text-sm font-medium border border-white/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-12">
            <div className="flex flex-wrap gap-4 mb-10 pb-10 border-b border-gray-100">
              <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary bg-brand-600 hover:bg-brand-700 border-none text-white rounded-full px-8">
                <FaExternalLinkAlt className="mr-2" /> Live Project
              </a>
              <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-100 rounded-full px-8">
                <FaGithub className="mr-2 text-lg" /> Client Repository
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="md:col-span-2 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Overview</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {project.description}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Challenges Faced</h3>
                  <div className="p-6 bg-amber-50 border border-amber-100 rounded-2xl text-amber-900 leading-relaxed">
                    {project.challenges}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Future Plans & Improvements</h3>
                  <div className="p-6 bg-brand-50 border border-brand-100 rounded-2xl text-brand-900 leading-relaxed">
                    {project.futurePlans}
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl border border-gray-100 h-fit">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Tech Stack Details</h4>
                <ul className="space-y-3">
                  {project.tech.map((tech, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-brand-500 rounded-full mr-3"></div>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
