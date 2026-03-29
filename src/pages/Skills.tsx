import { motion } from 'framer-motion';
import { Code, Palette, Users, BarChart, Zap, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: 'UI/UX Design',
    icon: <Palette />,
    skills: [
      { name: 'User Research', level: 95 },
      { name: 'Wireframing & Prototyping', level: 100 },
      { name: 'Visual Design', level: 98 },
      { name: 'Design Systems', level: 90 },
      { name: 'Interaction Design', level: 92 },
    ],
  },
  {
    title: 'Frontend Development',
    icon: <Code />,
    skills: [
      { name: 'React / Next.js', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Framer Motion', level: 88 },
      { name: 'Responsive Design', level: 100 },
    ],
  },
  {
    title: 'Tools & Software',
    icon: <Zap />,
    skills: [
      { name: 'Figma', level: 100 },
      { name: 'Adobe Creative Suite', level: 90 },
      { name: 'Sketch', level: 75 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Jira / Linear', level: 80 },
    ],
  },
];

const tools = [
  { name: 'Figma', category: 'Design' },
  { name: 'Sketch', category: 'Design' },
  { name: 'Adobe XD', category: 'Design' },
  { name: 'React', category: 'Development' },
  { name: 'Vue.js', category: 'Development' },
  { name: 'Tailwind CSS', category: 'Development' },
  { name: 'Framer Motion', category: 'Development' },
  { name: 'Storybook', category: 'Development' },
  { name: 'Git', category: 'DevOps' },
  { name: 'Vercel', category: 'DevOps' },
  { name: 'Notion', category: 'Product' },
  { name: 'Jira', category: 'Product' },
];

const Skills = () => {
  return (
    <div className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A blend of design craft, technical implementation, and collaborative leadership—always
            focused on delivering outstanding user experiences.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary mr-4">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-primary font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: idx * 0.05 + 0.2, duration: 1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Tools & Technologies</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 text-center hover:scale-105 transition-transform"
              >
                <div className="text-3xl mb-2">
                  {tool.category === 'Design' && '🎨'}
                  {tool.category === 'Development' && '⚙️'}
                  {tool.category === 'DevOps' && '🚀'}
                  {tool.category === 'Product' && '📊'}
                </div>
                <div className="font-medium">{tool.name}</div>
                <div className="text-xs text-gray-500 mt-1">{tool.category}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Methodology */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-3xl font-bold mb-6">Design Methodology</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              I follow a human‑centered, iterative process that balances creativity with
              rigor—ensuring every solution is both beautiful and effective.
            </p>
            <ul className="space-y-4">
              {[
                { icon: <Users />, text: 'Empathize with users through research and interviews' },
                { icon: <BarChart />, text: 'Define problems using data and user insights' },
                { icon: <Palette />, text: 'Ideate and prototype multiple solutions' },
                { icon: <Zap />, text: 'Test and iterate based on real feedback' },
                { icon: <Globe />, text: 'Launch and measure impact with analytics' },
              ].map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary mr-4">
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-8xl">📈</div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 rounded-3xl bg-gradient-to-br from-accent/20 to-yellow-400/20 -z-10"></div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="inline-block p-1 bg-gradient-to-r from-primary to-secondary rounded-2xl">
            <div className="bg-white dark:bg-dark-bg rounded-xl px-8 py-10">
              <h3 className="text-3xl font-bold mb-4">Let's build something amazing together</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                Have a project in mind? I'd love to hear about it and discuss how my skills can help
                bring your vision to life.
              </p>
              <button className="btn btn-primary">Start a Conversation</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;