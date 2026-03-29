import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Filter, Eye, BarChart } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'FinTech Dashboard',
    category: 'Web App',
    description: 'A comprehensive financial analytics dashboard for institutional investors, featuring real‑time data visualization and custom reporting.',
    tags: ['UI/UX', 'Data Viz', 'Figma', 'React'],
    imageColor: 'from-blue-500 to-cyan-400',
    metrics: { users: '10k+', satisfaction: '94%', launch: '2023' },
  },
  {
    id: 2,
    title: 'Health & Wellness Mobile App',
    category: 'Mobile',
    description: 'A habit‑tracking app with AI‑driven insights and gamified rewards to promote mental and physical wellbeing.',
    tags: ['Mobile', 'AI', 'User Research', 'Swift'],
    imageColor: 'from-green-500 to-emerald-400',
    metrics: { users: '50k+', satisfaction: '96%', launch: '2022' },
  },
  {
    id: 3,
    title: 'E‑Commerce Platform Redesign',
    category: 'Web App',
    description: 'Complete UX overhaul for a fashion retailer, resulting in a 40% increase in conversion rates.',
    tags: ['E‑Commerce', 'UX Audit', 'A/B Testing', 'Prototyping'],
    imageColor: 'from-purple-500 to-pink-400',
    metrics: { users: '200k+', satisfaction: '98%', launch: '2023' },
  },
  {
    id: 4,
    title: 'Design System',
    category: 'Design Ops',
    description: 'Scalable design system with component library, documentation, and accessibility guidelines adopted across 12 product teams.',
    tags: ['Design Systems', 'Documentation', 'Accessibility', 'Storybook'],
    imageColor: 'from-orange-500 to-yellow-400',
    metrics: { users: 'Internal', satisfaction: '100%', launch: '2024' },
  },
  {
    id: 5,
    title: 'Travel Booking Experience',
    category: 'Web App',
    description: 'End‑to‑end redesign of a travel booking flow, simplifying complex multi‑step processes into an intuitive single‑page experience.',
    tags: ['Travel', 'User Flow', 'Prototyping', 'User Testing'],
    imageColor: 'from-red-500 to-rose-400',
    metrics: { users: '150k+', satisfaction: '95%', launch: '2022' },
  },
  {
    id: 6,
    title: 'AR Interior Designer',
    category: 'Mobile',
    description: 'Augmented Reality app that lets users visualize furniture in their space using their phone camera.',
    tags: ['AR', '3D', 'Mobile', 'Unity'],
    imageColor: 'from-indigo-500 to-violet-400',
    metrics: { users: '30k+', satisfaction: '92%', launch: '2023' },
  },
];

const categories = ['All', 'Web App', 'Mobile', 'Design Ops'];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Projects & Case Studies</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A curated selection of work where design thinking solved real‑world problems and delivered
            measurable impact.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {cat === 'All' && <Filter size={16} className="inline mr-2" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="card overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Project Image */}
              <div className={`h-48 rounded-xl ${project.imageColor} relative overflow-hidden mb-6`}>
                <div className="absolute inset-0 flex items-center justify-center text-white text-6xl">
                  {project.category === 'Mobile' ? '📱' : project.category === 'Design Ops' ? '🎨' : '💻'}
                </div>
                <motion.div
                  className="absolute inset-0 bg-black/40 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                >
                  <div className="flex space-x-4">
                    <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-gray-200">
                      <Eye size={20} />
                    </button>
                    <button className="p-3 bg-white rounded-full text-gray-900 hover:bg-gray-200">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Content */}
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-sm font-medium text-primary">{project.category}</span>
                    <h3 className="text-2xl font-bold mt-1">{project.title}</h3>
                  </div>
                  <BarChart className="text-gray-400" size={20} />
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 text-center border-t border-gray-200 dark:border-gray-800 pt-4">
                  <div>
                    <div className="text-2xl font-bold">{project.metrics.users}</div>
                    <div className="text-sm text-gray-500">Users</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{project.metrics.satisfaction}</div>
                    <div className="text-sm text-gray-500">Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{project.metrics.launch}</div>
                    <div className="text-sm text-gray-500">Launch</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-20"
        >
          <div className="inline-block p-1 bg-gradient-to-r from-primary to-secondary rounded-2xl">
            <div className="bg-white dark:bg-dark-bg rounded-xl px-8 py-10">
              <h3 className="text-3xl font-bold mb-4">Want to see more?</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                Detailed case studies with research, process, and outcomes are available upon request.
                Reach out if you'd like to dive deeper.
              </p>
              <button className="btn btn-primary">Request Case Studies</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;