import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

// 💡 Import your images
import voiceanetrai from '../assets/projects/voiceanetrai.png';
import plplanner from '../assets/projects/plplanner.jpg';
import kindredspirit from '../assets/projects/kindredspirit.png';
import qr from '../assets/projects/qr.jpeg';
import hotel from '../assets/projects/hotel.png';
import smarthealth from '../assets/projects/smarthealth.jpg';
import biodiversity from '../assets/projects/biodiversity.png';
import beeventful from '../assets/projects/beeventful.png';
const projects = [
  {
    title: 'Voicea & NetraAi',
    description: 'Learning platform & IoT-based solution that aids visually impaired individuals with innovative assistive technology.',
    tech: 'JavaScript, React.js, Node.js, Express.js, Python',
    image: voiceanetrai,
    link: 'https://github.com/harshadak-30/LvoiceA',
    role: 'Web Developer',
    duration: '2025'
  },
  {
    title: 'Personal Life Planner',
    description: 'An android app to help users manage their daily tasks with AI assistant for better productivity and organization.',
    tech: 'Java, Firebase Database',
    image: plplanner,
    link: 'https://github.com/harshadak-30/PersonalLifePlanner',
    role: 'Android Developer',
    duration: '2025'
  },
  {
    title: 'Kindred Spirit',
    description: 'Social welfare app for donation and community interaction, promoting social responsibility and community engagement.',
    tech: 'Java, Firebase Database',
    image: kindredspirit,
    link: 'https://github.com/harshadak-30/KindredSpirit',
    role: 'Android Developer',
    duration: '2024'
  },
  {
    title: 'BeEventful',
    description: 'Professional Event management website with comprehensive features for event planning and management.',
    tech: 'HTML, CSS, JavaScript, Bootstrap',
    image: beeventful,
    link: 'https://chipper-stardust-941b55.netlify.app/',
    role: 'Frontend Developer',
    duration: '2024'
  },
  {
    title: 'Qr based attendance system',
    description: 'Qr based attendance system is a android app to provide intelligent attendance management',
    tech: 'HTML, CSS, JavaScript, Bootstrap, android,java',
    image: qr,
    link: 'https://github.com/harshadak-30/QrAttendanceSystem',
    role: 'Android Developer',
    duration: '2023'
  },
  {
    title: 'Smart Healthcare System',
    description: 'Smart Healthcare System is a web-based platform that uses machine learning to provide intelligent healthcare analytics and patient data management',
    tech: 'python, AI&ML, flask,html,css,javascript',
    image: smarthealth, 
    link: 'https://github.com/harshadak-30/Smart_healthpredict_system',
    role: 'AI&ML Developer',
    duration: '2025'
  },
  {
    title: 'Hotel Booking',
    description: 'Hotel booking web application built with Flask and MySQL. Users can register, log in, book rooms, and view their booking history online.',
    tech: 'HTML, CSS, JavaScript, Bootstrap , flask, sql , python',
    image: hotel,
    link: 'https://github.com/harshadak-30/Hotel_Booking',
    role: 'Frontend Developer',
    duration: '2025'
  },
  {
    title: 'Biodiversity Richness Analysis',
    description: 'Exploring Biodiversity Richness and Ecological Guidance Support System',
    tech: 'Python, Machine Learning, Flask, Streamlit',
    image: biodiversity,
    link: 'https://github.com/harshadak-30/BiodiversityRichness',
    role: 'Data Scientist',
    duration: '2025'
  }
];

function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <motion.h2
        className="text-4xl font-bold text-center text-purple-400 mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        My Projects
      </motion.h2>

      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <Tilt
            key={index}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            scale={1.03}
            transitionSpeed={1000}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg hover:shadow-purple-500/30 transition"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-5 flex flex-col h-full"
            >
              {/* 🖼️ Project Image */}
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}

              {/* 📝 Project Info */}
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-pink-400 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Role and Duration */}
                <div className="flex justify-between items-center mb-3 text-xs text-gray-400">
                  <span className="bg-purple-500/20 px-2 py-1 rounded">
                    {project.role}
                  </span>
                  <span>{project.duration}</span>
                </div>

                {/* 🛠️ Tech Stack */}
                <div className="mb-4">
                  <p className="text-xs text-gray-400 mb-1">Tech Stack:</p>
                  <p className="text-sm text-green-300 font-medium">
                    {project.tech}
                  </p>
                </div>

                {/* 🔗 Project Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  View Project →
                </a>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}

export default Projects;
