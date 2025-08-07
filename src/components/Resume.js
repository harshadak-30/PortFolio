import React from 'react';
import { motion } from 'framer-motion';

const internships = [
  {
    company: 'SUMAGO INFOTECH PVT. LTD',
    role: 'Web Development',
    duration: 'June 2022 - Aug 2022',
    technology: 'HTML, CSS, JavaScript, SQL'
  },
  {
    company: 'ACADEMOR',
    role: 'Data Scientist',
    duration: 'June 2023 - Aug 2023',
    technology: 'Python, Data Science'
  }
];

function Resume() {
  return (
    <section
      id="resume"
      className="min-h-[60vh] bg-black text-white px-6 py-20"
    >
      <motion.h2
        className="text-4xl font-bold text-purple-400 mb-12 text-center"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Experience & Resume
      </motion.h2>

      {/* Internships */}
      <div className="max-w-4xl mx-auto mb-12">
        <h3 className="text-2xl font-semibold text-center text-pink-400 mb-8">Internships</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {internships.map((internship, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl hover:scale-105 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <h4 className="text-lg font-semibold text-pink-400 mb-2">{internship.company}</h4>
              <p className="text-gray-300 mb-2">{internship.role}</p>
              <p className="text-sm text-gray-400 mb-3">{internship.duration}</p>
              <div className="flex flex-wrap gap-2">
                {internship.technology.split(', ').map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Resume Download */}
      <motion.div
        className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-lg max-w-xl mx-auto text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-lg text-gray-300 mb-6">
          Click the button below to download my resume and know more about my academic and technical background.
        </p>

        <a
          href="/Harshada_Kahandal.pdf"
          download
          className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-md transition"
        >
          📄 Download Resume
        </a>
      </motion.div>
    </section>
  );
}

export default Resume;
