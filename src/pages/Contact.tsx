import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Linkedin, Github, Twitter } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail />,
      title: 'Email',
      value: 'hello@designportfolio.dev',
      description: 'Response within 24 hours',
    },
    {
      icon: <Phone />,
      title: 'Phone',
      value: '+1 (555) 123‑4567',
      description: 'Mon‑Fri, 9am‑6pm EST',
    },
    {
      icon: <MapPin />,
      title: 'Location',
      value: 'Paris, France',
      description: 'Remote & onsite available',
    },
  ];

  const socialLinks = [
    { icon: <Linkedin />, label: 'LinkedIn', url: '#' },
    { icon: <Github />, label: 'GitHub', url: '#' },
    { icon: <Twitter />, label: 'Twitter', url: '#' },
  ];

  return (
    <div className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Have a project in mind? Want to collaborate? Or just say hi? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-8">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="card text-center">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{info.title}</h3>
                  <p className="text-gray-800 dark:text-gray-200 text-lg mb-1">{info.value}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{info.description}</p>
                </div>
              ))}

              {/* Social */}
              <div className="card">
                <h3 className="text-xl font-bold mb-6">Connect on Social</h3>
                <div className="flex justify-center space-x-4">
                  {socialLinks.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary hover:text-white transition-colors"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-6">
                  I share design tips, project updates, and industry thoughts regularly.
                </p>
              </div>

              {/* Availability */}
              <div className="card bg-gradient-to-br from-primary/5 to-secondary/5 border-0">
                <h3 className="text-xl font-bold mb-4">Current Availability</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 dark:text-gray-300">Freelance Projects</span>
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-sm font-medium">
                    Available
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 dark:text-gray-300">Full‑Time Roles</span>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 text-sm font-medium">
                    Considering
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-6">
                  I'm currently open to select freelance projects and interesting full‑time
                  opportunities.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="card">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="mx-auto text-green-500 mb-6" size={64} />
                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                    Thanks for reaching out! I'll get back to you within 24 hours. In the meantime,
                    feel free to explore my portfolio or connect on social media.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="btn btn-primary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.name
                              ? 'border-red-300 dark:border-red-700'
                              : 'border-gray-300 dark:border-gray-700'
                          } bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <div className="flex items-center text-red-500 text-sm mt-2">
                            <AlertCircle size={14} className="mr-1" /> {errors.name}
                          </div>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-lg border ${
                            errors.email
                              ? 'border-red-300 dark:border-red-700'
                              : 'border-gray-300 dark:border-gray-700'
                          } bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary`}
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <div className="flex items-center text-red-500 text-sm mt-2">
                            <AlertCircle size={14} className="mr-1" /> {errors.email}
                          </div>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.subject
                            ? 'border-red-300 dark:border-red-700'
                            : 'border-gray-300 dark:border-gray-700'
                        } bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary`}
                        placeholder="Project inquiry, collaboration, etc."
                      />
                      {errors.subject && (
                        <div className="flex items-center text-red-500 text-sm mt-2">
                          <AlertCircle size={14} className="mr-1" /> {errors.subject}
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Your Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={6}
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.message
                            ? 'border-red-300 dark:border-red-700'
                            : 'border-gray-300 dark:border-gray-700'
                        } bg-white dark:bg-dark-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none`}
                        placeholder="Tell me about your project, timeline, budget, and any specific requirements..."
                      />
                      {errors.message && (
                        <div className="flex items-center text-red-500 text-sm mt-2">
                          <AlertCircle size={14} className="mr-1" /> {errors.message}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        * Required fields
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-primary inline-flex items-center"
                      >
                        {isSubmitting ? (
                          'Sending...'
                        ) : (
                          <>
                            Send Message <Send className="ml-2" size={18} />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* FAQ Preview */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-12"
            >
              <h3 className="text-2xl font-bold mb-6">Frequently Asked</h3>
              <div className="space-y-4">
                {[
                  {
                    q: 'What is your typical project timeline?',
                    a: 'Timelines vary by scope, but most projects range from 4‑12 weeks. I provide a detailed schedule after our initial discovery call.',
                  },
                  {
                    q: 'Do you work with international clients?',
                    a: 'Absolutely! I work remotely with clients across time zones. Fluent in English and French.',
                  },
                  {
                    q: 'What are your rates?',
                    a: 'I offer project‑based pricing or retainer models. Rates depend on complexity, timeline, and ongoing support needs.',
                  },
                ].map((faq, idx) => (
                  <div key={idx} className="card py-4">
                    <h4 className="font-bold mb-2">{faq.q}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;