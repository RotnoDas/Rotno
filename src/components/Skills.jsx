import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const skillsData = [
  { name: 'HTML5', level: 90, category: 'Frontend' },
  { name: 'CSS3', level: 85, category: 'Frontend' },
  { name: 'JavaScript', level: 80, category: 'Frontend' },
  { name: 'React', level: 75, category: 'Frontend' },
  { name: 'Tailwind', level: 85, category: 'Frontend' },
  { name: 'Node.js', level: 60, category: 'Backend' },
  { name: 'C/C++', level: 70, category: 'Programming' },
];

const COLORS = ['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#0284c7', '#0369a1', '#075985'];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-brand-500 mx-auto rounded-full mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A visual representation of my proficiency across different technologies and programming languages.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={skillsData}
                layout="vertical"
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#4b5563', fontSize: 14, fontWeight: 500 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="level" radius={[0, 4, 4, 0]} barSize={24}>
                  {skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
             <div className="p-4 bg-slate-50 rounded-lg">
               <span className="block font-bold text-gray-800">Frontend</span>
               <span className="text-sm text-gray-500">React, Tailwind, JS</span>
             </div>
             <div className="p-4 bg-slate-50 rounded-lg">
               <span className="block font-bold text-gray-800">Backend</span>
               <span className="text-sm text-gray-500">Node.js, Express</span>
             </div>
             <div className="p-4 bg-slate-50 rounded-lg">
               <span className="block font-bold text-gray-800">Core</span>
               <span className="text-sm text-gray-500">C, C++, Python</span>
             </div>
             <div className="p-4 bg-slate-50 rounded-lg">
               <span className="block font-bold text-gray-800">Tools</span>
               <span className="text-sm text-gray-500">Git, Figma</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
