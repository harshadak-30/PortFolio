import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const certifications = [
  {
    title: 'Android Development',
    issuer: 'SimpliLearn',
    description: 'Covered Java, Firebase Database',
    year: '2024'
  },
  {
    title: 'Web Development',
    issuer: 'Coursevita',
    description: 'Covered HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, SQL',
    year: '2023'
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'AWS',
    description: 'Learned cloud concepts, core AWS services, security best practices, cloud architecture principles',
    year: '2023'
  },
  {
    title: 'Python Training',
    issuer: 'IIT Bombay (Spoken Tutorial)',
    description: 'Comprehensive Python programming course',
    year: '2023'
  }
];

const achievements = [
  {
    title: 'Top 5 - Innovera National Hackathon',
    description: 'Selected in Top 5 at KKWIEER, Nashik',
    year: '2025'
  },
  {
    title: 'Finalist - PICT Impetus International Project Competition',
    description: 'Reached finals in international project competition',
    year: '2025'
  },
  {
    title: 'Institute Topper',
    description: 'Diploma (2021 to 2023)',
    year: '2023'
  },
  {
    title: 'Outstanding Performance in Web Development',
    description: 'Certified in Sumago Infotech',
    year: '2022'
  },
  {
    title: 'Student of the Year',
    description: 'School recognition for academic excellence',
    year: '2020'
  }
];

function Gallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const openModal = (cert) => {
    setSelectedCert(cert);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCert(null);
  };

  return (
    <section id="gallery" className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Certifications Section */}
      <motion.h2
        className="text-4xl font-bold text-center text-purple-400 mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Certifications & Achievements
      </motion.h2>

      {/* Certifications */}
      <div className="max-w-6xl mx-auto mb-16">
        <h3 className="text-2xl font-semibold text-center text-pink-400 mb-8">Certifications</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 hover:scale-105 transition cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => openModal(cert)}
            >
              <div className="aspect-square mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-2">🏆</div>
                  <div className="text-xs text-gray-300">Certificate</div>
                </div>
              </div>
              <h4 className="text-lg font-semibold text-pink-400 mb-2">{cert.title}</h4>
              <p className="text-sm text-gray-300 mb-1">{cert.issuer}</p>
              <p className="text-xs text-gray-400 mb-2">{cert.description}</p>
              <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded">
                {cert.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-semibold text-center text-pink-400 mb-8">Achievements</h3>
        <div className="space-y-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-semibold text-pink-400 mb-2">{achievement.title}</h4>
                  <p className="text-gray-300">{achievement.description}</p>
                </div>
                <span className="text-sm text-purple-400 bg-purple-500/20 px-3 py-1 rounded">
                  {achievement.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Co-Curricular Activities */}
      <div className="max-w-4xl mx-auto mt-16">
        <h3 className="text-2xl font-semibold text-center text-pink-400 mb-8">Co-Curricular Activities</h3>
        <motion.div
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ul className="space-y-3 text-gray-300">
            <li>• Participation in Paper presentation competition at EQUINOX</li>
            <li>• Attended workshops - Cyber Security, TensorFlow(ML), Django, Generative AI and Java REST API using SpringBoot</li>
            <li>• Participated in technical events and hackathons to enhance problem-solving</li>
            <li>• Led some projects successfully, demonstrating leadership and technical skills</li>
          </ul>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && selectedCert && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 max-w-2xl w-full"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-full h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🏆</div>
                    <div className="text-lg text-gray-300">Certificate</div>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-pink-400 mb-2">{selectedCert.title}</h3>
                <p className="text-gray-300 mb-2">{selectedCert.issuer}</p>
                <p className="text-sm text-gray-400 mb-4">{selectedCert.description}</p>
                <span className="text-sm text-purple-400 bg-purple-500/20 px-3 py-1 rounded">
                  {selectedCert.year}
                </span>
                <button
                  onClick={closeModal}
                  className="mt-4 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-md transition"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Gallery; 