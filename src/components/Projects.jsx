import { Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export const projectsData = [
  {
    id: 'github-issues-tracker',
    name: 'GitHub Issues Tracker',
    image: '/project_placeholder.png',
    tech: ['JavaScript', 'Tailwind CSS'],
    description: 'A fully functional frontend application utilizing modular JavaScript architecture to retrieve, track, and manage repository issues.',
    liveLink: 'https://git-hub-issues-tracker-one.vercel.app/',
    githubLink: 'https://github.com/RotnoDas/github-issues-tracker',
    challenges: 'Handling asynchronous data fetching and state management without a framework required careful planning of the architecture. Ensuring responsive design with Tailwind CSS while dynamically creating DOM elements was also a key challenge.',
    futurePlans: 'Implement user authentication to allow users to save their favorite repositories. Add a dark mode feature and integrate with a backend for caching API responses.'
  },
  {
    id: 'job-application-tracker',
    name: 'Interactive Job Application Tracker',
    image: '/project_placeholder.png',
    tech: ['Vanilla JavaScript', 'HTML', 'CSS'],
    description: 'A state-driven dashboard application featuring dynamic counters to monitor application statuses in real time.',
    liveLink: 'https://job-tracker-b.netlify.app/',
    githubLink: 'https://github.com/RotnoDas/job-application-tracker',
    challenges: 'Implementing strict DOM manipulation and clean business logic utilizing pure Vanilla JavaScript, completely independently of frontend frameworks, was challenging but highly rewarding for mastering core web APIs.',
    futurePlans: 'Migrate the application to React for better state management. Add data visualization charts to track application success rates over time.'
  },
  {
    id: 'simple-app-store',
    name: 'Simple App Store',
    image: '/project_placeholder.png',
    tech: ['React', 'Tailwind CSS'],
    description: 'A web application simulating a digital app store, focusing on clean layout and smooth user navigation.',
    liveLink: 'https://simple-app-store-tawny.vercel.app/',
    githubLink: 'https://github.com/RotnoDas/simple-app-store',
    challenges: 'Designing customized, responsive components from scratch using Tailwind CSS to highlight application details and imagery while maintaining a cohesive look and feel.',
    futurePlans: 'Add a mock payment gateway integration for a more realistic store experience. Implement a robust search and filtering system for apps.'
  },
  {
    id: 'keen-keeper',
    name: 'Keen Keeper',
    image: '/project_placeholder.png',
    tech: ['React', 'React Router', 'Tailwind CSS'],
    description: 'Log calls, texts, and video interactions and view a chronological activity feed. Visualize interaction types and counts with an interactive pie chart.',
    liveLink: 'https://keen-keeper-theta-sooty.vercel.app/',
    githubLink: 'https://github.com/RotnoDas/keen-keeper',
    challenges: 'Integrating data visualization libraries smoothly within the React ecosystem and managing complex state across multiple routes using React Router.',
    futurePlans: 'Introduce backend integration to persist user data across sessions. Enhance the analytics dashboard with more detailed insights and graphs.'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A selection of my recent work, showcasing my skills in frontend development and UI design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projectsData.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group">
              <div className="relative overflow-hidden h-64">
                <div className="absolute inset-0 bg-brand-900/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="px-3 py-1 bg-brand-50 text-brand-600 rounded-full text-xs font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{project.name}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <Link to={`/project/${project.id}`} className="btn btn-primary bg-brand-600 hover:bg-brand-700 border-none text-white px-6 rounded-full">
                    View Details
                  </Link>
                  <div className="flex gap-4">
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
                      <FaGithub className="text-2xl" />
                    </a>
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-600 transition-colors">
                      <FaExternalLinkAlt className="text-xl" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
