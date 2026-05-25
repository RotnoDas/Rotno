import { FaEnvelope, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          
          <a href="mailto:rotnodas1234@gmail.com" className="flex flex-col items-center p-8 bg-slate-50 rounded-2xl border border-gray-100 hover:shadow-md hover:border-brand-200 transition-all group">
            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <FaEnvelope className="text-2xl" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Email</h3>
            <p className="text-sm text-gray-500 text-center">rotnodas1234@gmail.com</p>
          </a>

          <a href="tel:+8801757411794" className="flex flex-col items-center p-8 bg-slate-50 rounded-2xl border border-gray-100 hover:shadow-md hover:border-brand-200 transition-all group">
            <div className="w-16 h-16 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <FaPhoneAlt className="text-2xl" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
            <p className="text-sm text-gray-500 text-center">+880 1757 411794</p>
          </a>

          <a href="https://wa.me/8801757411794" target="_blank" rel="noreferrer" className="flex flex-col items-center p-8 bg-slate-50 rounded-2xl border border-gray-100 hover:shadow-md hover:border-brand-200 transition-all group">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <FaWhatsapp className="text-3xl" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
            <p className="text-sm text-gray-500 text-center">+880 1757 411794</p>
          </a>

        </div>
      </div>
    </section>
  );
};

export default Contact;
