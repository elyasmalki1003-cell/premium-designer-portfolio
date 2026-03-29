import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, User, ArrowRight, BookOpen, TrendingUp, MessageCircle } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Design Systems in 2025',
    excerpt: 'How modular, AI‑assisted design systems will shape product development and team collaboration.',
    category: 'Design Systems',
    readTime: '8 min',
    date: 'Mar 15, 2025',
    author: 'Alex Designer',
    tags: ['Design Systems', 'AI', 'Figma'],
    imageColor: 'from-blue-500 to-cyan-400',
    featured: true,
  },
  {
    id: 2,
    title: 'Accessibility Beyond Compliance',
    excerpt: 'Moving from checkbox accessibility to truly inclusive design that serves everyone.',
    category: 'Accessibility',
    readTime: '6 min',
    date: 'Feb 28, 2025',
    author: 'Sam Inclusive',
    tags: ['Accessibility', 'Inclusive Design', 'WCAG'],
    imageColor: 'from-green-500 to-emerald-400',
    featured: false,
  },
  {
    id: 3,
    title: 'Micro‑interactions That Delight',
    excerpt: 'Small animations with big impact: a deep dive into subtle motion design principles.',
    category: 'UI Animation',
    readTime: '10 min',
    date: 'Feb 10, 2025',
    author: 'Motion Max',
    tags: ['Animation', 'Framer', 'UX'],
    imageColor: 'from-purple-500 to-pink-400',
    featured: false,
  },
  {
    id: 4,
    title: 'Designing for Voice Interfaces',
    excerpt: 'How VUI challenges traditional screen‑based design and what we can learn from it.',
    category: 'Voice UI',
    readTime: '12 min',
    date: 'Jan 22, 2025',
    author: 'Voice Vera',
    tags: ['VUI', 'Conversational Design', 'AI'],
    imageColor: 'from-orange-500 to-yellow-400',
    featured: false,
  },
  {
    id: 5,
    title: 'The ROI of Good UX',
    excerpt: 'Quantifying how user‑centered design translates into business metrics and revenue.',
    category: 'Business',
    readTime: '9 min',
    date: 'Jan 5, 2025',
    author: 'Biz Ben',
    tags: ['ROI', 'Metrics', 'Business'],
    imageColor: 'from-red-500 to-rose-400',
    featured: false,
  },
  {
    id: 6,
    title: 'Dark Mode Done Right',
    excerpt: 'Beyond color inversion: creating comfortable, accessible dark themes for complex apps.',
    category: 'Visual Design',
    readTime: '7 min',
    date: 'Dec 18, 2024',
    author: 'Dark Diana',
    tags: ['Dark Mode', 'Color Theory', 'Accessibility'],
    imageColor: 'from-indigo-500 to-violet-400',
    featured: false,
  },
];

const Blog = () => {
  return (
    <div className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Design Blog & Articles</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Thoughts, tutorials, and insights on UI/UX design, frontend development, and the
            intersection of creativity and technology.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          {blogPosts
            .filter((post) => post.featured)
            .map((post) => (
              <div
                key={post.id}
                className="card overflow-hidden hover:shadow-2xl transition-shadow"
              >
                <div className="grid md:grid-cols-2 gap-10 items-center">
                  <div className={`h-64 rounded-2xl ${post.imageColor} relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center text-white text-8xl">
                      📚
                    </div>
                  </div>
                  <div>
                    <div className="inline-flex items-center px-4 py-1 rounded-full bg-primary/10 text-primary font-medium mb-4">
                      <TrendingUp size={14} className="mr-2" /> Featured Article
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{post.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">{post.excerpt}</p>
                    <div className="flex flex-wrap items-center text-sm text-gray-500 mb-6">
                      <span className="flex items-center mr-4">
                        <User size={14} className="mr-1" /> {post.author}
                      </span>
                      <span className="flex items-center mr-4">
                        <Calendar size={14} className="mr-1" /> {post.date}
                      </span>
                      <span className="flex items-center">
                        <Clock size={14} className="mr-1" /> {post.readTime} read
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm"
                        >
                          <Tag size={12} className="inline mr-1" /> {tag}
                        </span>
                      ))}
                    </div>
                    <button className="btn btn-primary inline-flex items-center">
                      Read Full Article <ArrowRight className="ml-2" size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </motion.div>

        {/* Blog Grid */}
        <div>
          <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts
              .filter((post) => !post.featured)
              .map((post, idx) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="card hover:shadow-2xl transition-all cursor-pointer group"
                >
                  <div className={`h-40 rounded-xl ${post.imageColor} mb-6 relative overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center text-white text-6xl">
                      {post.category === 'Accessibility' && '♿'}
                      {post.category === 'UI Animation' && '🎬'}
                      {post.category === 'Voice UI' && '🎤'}
                      {post.category === 'Business' && '📈'}
                      {post.category === 'Visual Design' && '🎨'}
                      {post.category === 'Design Systems' && '🧩'}
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/90 text-gray-900 text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar size={12} className="mr-1" /> {post.date}
                    </div>
                    <div className="flex items-center">
                      <Clock size={12} className="mr-1" /> {post.readTime}
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center">
                    <div className="flex items-center">
                      <User size={14} className="mr-2 text-gray-400" />
                      <span className="text-sm">{post.author}</span>
                    </div>
                    <ArrowRight size={18} className="text-gray-400 group-hover:text-primary transition-colors" />
                  </div>
                </motion.article>
              ))}
          </div>
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-24"
        >
          <div className="card text-center bg-gradient-to-br from-primary/5 to-secondary/5 border-0">
            <BookOpen className="mx-auto text-primary mb-6" size={48} />
            <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
              Subscribe to my monthly design digest—curated articles, tools, and insights delivered
              straight to your inbox. No spam, ever.
            </p>
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="btn btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4">
              Join 2,500+ designers and developers who read regularly.
            </p>
          </div>
        </motion.div>

        {/* Comments / Interaction */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="inline-flex items-center px-6 py-4 bg-gray-100 dark:bg-gray-800 rounded-2xl">
            <MessageCircle className="mr-3 text-primary" size={24} />
            <p className="text-gray-700 dark:text-gray-300">
              Have a topic you'd like me to write about?{' '}
              <a href="#" className="text-primary font-medium hover:underline">
                Send a suggestion
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Blog;