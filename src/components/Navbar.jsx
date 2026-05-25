import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-medium">
            <li><a href="/#about">About Me</a></li>
            <li><a href="/#skills">Skills</a></li>
            <li><a href="/#projects">Projects</a></li>
            <li><a href="/#contact">Contact</a></li>
          </ul>
        </div>
        <Link to="/" className="btn btn-ghost text-xl font-bold tracking-tight text-brand-600">Rotno Das</Link>
      </div>
      <div className="navbar-end hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li><a href="/#about" className="hover:text-brand-600 transition-colors">About Me</a></li>
          <li><a href="/#skills" className="hover:text-brand-600 transition-colors">Skills</a></li>
          <li><a href="/#projects" className="hover:text-brand-600 transition-colors">Projects</a></li>
          <li><a href="/#contact" className="hover:text-brand-600 transition-colors">Contact</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
