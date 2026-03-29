import { motion } from 'framer-motion';
import { Award, BookOpen, Briefcase, Calendar, MapPin, Users } from 'lucide-react';

const timeline = [
  {
    year: '2022‑Present',
    title: 'Senior Product Designer',
    company: 'TechVision Inc.',
    description: 'Leading design for enterprise SaaS products, mentoring junior designers.',
  },
  {
    year: '2020‑2022',
    title: 'UI/UX Designer',
    company: 'CreativeMinds Agency',
    description: 'Designed mobile and web apps for startups across fintech, health, and e‑commerce.',
  },
  {
    year: '2018‑2020',
    title: 'Visual Designer',
    company: 'PixelCraft Studio',
    description: 'Created brand identities, marketing materials, and early‑stage UI concepts.',
  },
  {
    year: '2016‑2018',
    title: 'B.Sc. Graphic Design',
    company: 'University of Art & Technology',
    description: 'Graduated with honors. Focus on human‑computer interaction and design theory.',
  },
];

const About = () => {
  return (
    <div className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-8">About Me</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
          I believe great design isn't just about how something looks—it's about how it works, feels,
          and improves people's lives. My philosophy combines empathy, precision, and a relentless
          focus on the user.
        </p>

        {/* Philosophy Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: <Users />,
              title: 'User‑Centric',
              description: 'Every decision starts with understanding the human behind the screen.',
            },
            {
              icon: <BookOpen />,
              title: 'Continuous Learning',
              description: 'Design evolves daily; I stay curious and adapt to new tools and trends.',
            },
            {
              icon: <Briefcase />,
              title: 'Business‑Aligned',
              description: 'Beautiful design must also drive measurable results for the business.',
            },
          ].map((item, idx) => (
            <div key={idx} className="card text-center">
              <div className="text-primary mb-4 flex justify-center">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <h2 className="text-3xl font-bold mb-10">My Journey</h2>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-secondary"></div>

          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative flex items-center mb-12 ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white dark:border-dark-bg z-10"></div>

              {/* Content */}
              <div
                className={`ml-16 md:ml-0 md:w-5/12 ${
                  idx % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                }`}
              >
                <div className="bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-lg">
                  <div className="text-sm text-primary font-semibold mb-1">{item.year}</div>
                  <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  <div className="text-gray-600 dark:text-gray-400 mb-2">{item.company}</div>
                  <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Personal */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          <div>
            <h3 className="text-2xl font-bold mb-6">Outside of Design</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              When I'm not pushing pixels, you'll find me hiking in the mountains, experimenting with
              amateur photography, or reading sci‑fi novels. I believe a balanced life fuels creativity.
            </p>
            <div className="flex items-center text-gray-600 dark:text-gray-400">
              <MapPin className="mr-2" size={18} />
              Based in Paris, France · Open to remote opportunities
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">Certifications & Awards</h3>
            <ul className="space-y-3">
              {[
                'Google UX Design Professional Certificate',
                'Figma Community Award 2023',
                'Awwwards Site of the Day (x2)',
                'Adobe Creative Jam Finalist',
              ].map((cert, idx) => (
                <li key={idx} className="flex items-center">
                  <Award className="text-primary mr-3" size={18} />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;