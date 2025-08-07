import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaCode, FaMobile, FaDatabase, FaPencilRuler, FaUsers, FaLightbulb
} from 'react-icons/fa';

const services = [
  {
    icon: <FaCode className="text-4xl text-purple-400" />,
    title: 'Web Development',
    description: 'Full-stack web development using modern technologies like React.js, Node.js, Express.js, and MongoDB.',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML/CSS', 'JavaScript']
  },
  {
    icon: <FaMobile className="text-4xl text-purple-400" />,
    title: 'Android Development',
    description: 'Native Android app development using Java and Firebase for backend services.',
    skills: ['Java', 'Firebase', 'Android Studio', 'Mobile UI/UX']
  },
  {
    icon: <FaDatabase className="text-4xl text-purple-400" />,
    title: 'Data Science & Machine Learning',
    description: 'Building data-driven solutions and predictive models using Python, ML frameworks, and visualization tools.',
    skills: ['Python', 'Pandas', 'NumPy', 'TensorFlow', 'Scikit-learn', 'Matplotlib', 'Flask']
  },
  {
    icon: <FaPencilRuler className="text-4xl text-purple-400" />,
    title: 'UI/UX Design',
    description: 'Design engaging, user-friendly interfaces using tools and practices like wireframing, prototyping, and responsive design.',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Responsive Design']
  },
  {
    icon: <FaUsers className="text-4xl text-purple-400" />,
    title: 'Team Leadership',
    description: 'Leading projects and teams with strong communication and problem-solving skills.',
    skills: ['Leadership', 'Communication', 'Teamwork', 'Problem-Solving']
  },
  {
    icon: <FaLightbulb className="text-4xl text-purple-400" />,
    title: 'Innovation',
    description: 'Creating innovative solutions for social impact and community welfare.',
    skills: ['Innovation', 'Social Impact', 'Community Projects', 'Creative Thinking']
  }
];



function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white">
      <motion.h2
        className="text-4xl font-bold text-center text-purple-400 mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        My Services & Skills
      </motion.h2>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:scale-105 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-pink-400 mb-3 text-center">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm mb-4 text-center">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {service.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    
    </section>
  );
}

export default Services;
