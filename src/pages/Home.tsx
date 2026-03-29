import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Code, Palette, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="section-padding">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto pt-12 md:pt-24"
      >
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-medium mb-6">
          <Sparkles size={16} className="mr-2" />
          Premium UI/UX Designer Portfolio
        </div>
        <h1 className="text-5xl md:text-7xl font-heading font-bold tracking-tight mb-6">
          Crafting <span className="text-primary">Digital Experiences</span> That Inspire
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto">
          Hi, I'm a passionate designer who blends aesthetics with functionality to create intuitive,
          accessible, and visually stunning digital products.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-primary inline-flex items-center justify-center text-lg"
          >
            View My Work <ArrowRight className="ml-2" size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn bg-transparent border-2 border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Download Resume
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
      >
        {[
          { value: '50+', label: 'Projects Delivered', icon: <Code /> },
          { value: '5+', label: 'Years Experience', icon: <Palette /> },
          { value: '100%', label: 'Client Satisfaction', icon: <Sparkles /> },
          { value: 'Fast', label: 'Turnaround', icon: <Zap /> },
        ].map((stat, idx) => (
          <div key={idx} className="card text-center">
            <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
            <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            <div className="mt-4 text-primary flex justify-center">{stat.icon}</div>
          </div>
        ))}
      </motion.div>

      {/* Featured Project Preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-24"
      >
        <h2 className="text-3xl font-bold mb-8 text-center">Featured Project</h2>
        <div className="card overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-full h-64 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-5xl">🎨</div>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">E‑Commerce Redesign</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                A complete UX overhaul for a fashion retailer, resulting in a 40% increase in conversion rates
                and a 25% reduction in bounce rate.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['UI/UX', 'Research', 'Prototyping', 'User Testing'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm">
                    {tag}
                  </span>
                ))}
              </div>
              <button className="btn btn-secondary">View Case Study</button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;