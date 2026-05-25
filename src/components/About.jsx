const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 glass-card p-8 rounded-2xl bg-brand-50/50 border border-brand-100">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">My Journey</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I am a passionate and analytical Junior Frontend Developer, currently pursuing my B.Sc. in Computer Science and Engineering at Pabna University of Science and Technology. My journey into web development began with a fascination for building interactive digital experiences.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I specialize in building fast, accessible, and SEO-friendly applications using React, Next.js, and modern JavaScript. I thrive in creating clean, maintainable code and translating complex logic into user-friendly interfaces.
            </p>
            <p className="text-gray-600 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, playing sports, or engaging in creative hobbies that help keep my mind sharp and imaginative.
            </p>
          </div>

          <div className="order-1 md:order-2 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-brand-600 text-3xl mb-2">1+</h4>
                <p className="text-sm text-gray-500 font-medium">Years coding experience</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-brand-600 text-3xl mb-2">10+</h4>
                <p className="text-sm text-gray-500 font-medium">Projects Completed</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-brand-500 rounded-full mr-3"></span>
                  <strong>Email:</strong>&nbsp;rotnodas1234@gmail.com
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-brand-500 rounded-full mr-3"></span>
                  <strong>Phone:</strong>&nbsp;+880 1757 411794
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-brand-500 rounded-full mr-3"></span>
                  <strong>Location:</strong>&nbsp;Bogura, Rajshahi, Bangladesh
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
