import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCertificate, FaTrophy, FaMedal, FaAward, FaStar, FaUserGraduate, FaChevronLeft, FaChevronRight, FaChalkboardTeacher, FaLaptopCode, FaUsers, FaProjectDiagram, FaShieldAlt, FaBrain, FaCode, FaRocket } from 'react-icons/fa';

// Import certification images
import androidCert from '../assets/gallery/android.png';
import webCert from '../assets/gallery/webCV.png';
import awsCert from '../assets/gallery/aws.png';
import pythonCert from '../assets/gallery/python.png';
import aiCert from '../assets/gallery/ai_certificate.jpg';
import dataScienceCert from '../assets/gallery/datascience.png';
import cybersecurityCert from '../assets/gallery/cybersecurity.png';
import microsoftCert from '../assets/gallery/microsoft.png';
import hack2skillCert from '../assets/gallery/Hack2skill-Certificate.png';
import zensarCert from '../assets/gallery/zensar.png';
import neuroCert from '../assets/gallery/neuro.jpeg';
import mernCert from '../assets/gallery/mern.png';
// Import achievement images
import innovera from '../assets/gallery/innovera.jpg';
import pictImg from '../assets/gallery/pict.jpg';
import topper from '../assets/gallery/topper.jpg';

import outstanding from '../assets/gallery/outstanding.jpg';
import student_of_year from '../assets/gallery/school.jpg';
const certifications = [
  {
    title: 'Android Development',
    issuer: 'SimpliLearn',
    description: 'Covered Java, Firebase Database',
    year: '2025',
    image: androidCert,
    alt: 'Android Development Certificate'
  },
  {
    title: 'Web Development',
    issuer: 'Coursevita',
    description: 'Covered HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, SQL',
    year: '2024',
    image: webCert,
    alt: 'Web Development Certificate'
  },
  {
    title: 'AWS Cloud Foundations',
    issuer: 'AWS',
    description: 'Learned cloud concepts, core AWS services, security best practices, cloud architecture principles',
    year: '2025',
    image: awsCert,
    alt: 'AWS Cloud Certificate'
  },
  {
    title: 'Python Training',
    issuer: 'IIT Bombay (Spoken Tutorial)',
    description: 'Comprehensive Python programming course',
    year: '2024',
    image: pythonCert,
    alt: 'Python Training Certificate'
  },
  {
    title: 'Artificial Intelligence & Machine Learning',
    issuer: 'Tech Institute',
    description: 'Comprehensive AI/ML course covering algorithms, neural networks, and deep learning',
    year: '2025',
    image: aiCert,
    alt: 'AI & ML Certificate'
  },
  {
    title: 'MERN Stack',
    issuer: 'Apna Collage',
    description: 'Covered HTML, CSS, JavaScript, Node.js, Express.js, MongoDB',
    year: '2025',
    image: mernCert,
    alt: 'MERN Stack Certificate'
  },
  {
    title: 'Data Science Fundamentals',
    issuer: 'Data Analytics Institute',
    description: 'Data analysis, visualization, statistics, and machine learning fundamentals',
    year: '2023',
    image: dataScienceCert,
    alt: 'Data Science Certificate'
  },
  {
    title: 'Cybersecurity Essentials',
    issuer: 'Security Academy',
    description: 'Network security, ethical hacking, and cybersecurity best practices',
    year: '2023',
    image: cybersecurityCert,
    alt: 'Cybersecurity Certificate'
  },
  {
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    description: 'Cloud computing concepts, Azure services, and cloud architecture',
    year: '2024',
    image: microsoftCert,
    alt: 'Microsoft Azure Certificate'
  },
  {
    title: 'Zensar ',
    issuer: 'Zensar Technologies',
    description: 'Employability skill Development program',
    year: '2025',
    image: zensarCert,
    alt: 'Zensar RPG Foundation Certificate'
  },
  {
    title: 'Neuron 4.0',
    issuer: 'KKWIEER',
    description: 'Participated in Neuron 4.0',
    year: '2024',
    image: neuroCert,
    alt: 'Neuron 4.0 Certificate'
  },
  {
    title: 'GDG Solution Challenge',
    issuer: 'Hack2Skill',
    description: 'Participated in GDG Solution Challenge',
    year: '2024',
    image: hack2skillCert,
    alt: 'GDG Solution Challenge Certificate'
  },
];

const achievements = [
  {
    title: 'Top 5 - Innovera National Hackathon',
    description: 'Selected in Top 5 at KKWIEER, Nashik',
    year: '2025',
    icon: <FaTrophy className="text-yellow-400 text-3xl" />,
    image: innovera,
    alt: 'Innovera Hackathon Team Photo'
  },
  {
    title: 'Finalist - PICT Impetus International Project Competition',
    description: 'Reached finals in international project competition',
    year: '2025',
    icon: <FaMedal className="text-blue-400 text-3xl" />,
    image: pictImg,
    alt: 'PICT Competition Certificate'
  },
  {
    title: 'Institute Topper',
    description: 'Diploma (2021 to 2023)',
    year: '2023',
    icon: <FaUserGraduate className="text-purple-400 text-3xl" />,
    image: topper,
    alt: 'Institute Topper Certificate'
  },
  {
    title: 'Outstanding Performance in Web Development',
    description: 'Certified in Sumago Infotech',
    year: '2022',
    icon: <FaAward className="text-green-400 text-3xl" />,
    image: outstanding,
    alt: 'Web Development Achievement'
  },
  {
    title: 'Student of the Year',
    description: 'School recognition for academic excellence',
    year: '2020',
    icon: <FaStar className="text-red-400 text-3xl" />,
    image: student_of_year,
    alt: 'Student of the Year Award'
  },
  {
    title: 'GDG Solution Challenge',
    description: 'Participated and contributed in Google Developer Groups Solution Challenge',
    year: '2025',
    icon: <FaAward className="text-blue-400 text-3xl" />,
    image: hack2skillCert,
    alt: 'GDG Solution Challenge 2025'
  }
];

function Gallery() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [currentAchievement, setCurrentAchievement] = useState(0);
  const [isAchievementAutoPlaying, setIsAchievementAutoPlaying] = useState(true);

  // Auto-play slideshow for certifications
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % Math.ceil(certifications.length / 3));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying]);

  // Auto-play slideshow for achievements
  useEffect(() => {
    if (isAchievementAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentAchievement((prev) => (prev + 1) % achievements.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isAchievementAutoPlaying]);

  const openModal = (cert) => {
    setSelectedCert(cert);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCert(null);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(certifications.length / 3));
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(certifications.length / 3)) % Math.ceil(certifications.length / 3));
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const nextAchievement = () => {
    setCurrentAchievement((prev) => (prev + 1) % achievements.length);
    setIsAchievementAutoPlaying(false);
  };

  const prevAchievement = () => {
    setCurrentAchievement((prev) => (prev - 1 + achievements.length) % achievements.length);
    setIsAchievementAutoPlaying(false);
  };

  const goToAchievement = (index) => {
    setCurrentAchievement(index);
    setIsAchievementAutoPlaying(false);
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
        
        {/* Slideshow Container */}
        <div className="relative overflow-hidden">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-purple-600/80 hover:bg-purple-700 text-white p-3 rounded-full transition"
          >
            <FaChevronLeft className="text-xl" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-purple-600/80 hover:bg-purple-700 text-white p-3 rounded-full transition"
          >
            <FaChevronRight className="text-xl" />
          </button>

          {/* Slideshow */}
          <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {Array.from({ length: Math.ceil(certifications.length / 3) }).map((_, slideIndex) => (
              <div key={slideIndex} className="w-full flex-shrink-0">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-8">
                  {certifications.slice(slideIndex * 3, slideIndex * 3 + 3).map((cert, index) => (
                    <motion.div
                      key={slideIndex * 3 + index}
                      className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition cursor-pointer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => openModal(cert)}
                    >
                      <div className="aspect-square overflow-hidden rounded-lg">
                        {cert.image ? (
                          <img
                            src={cert.image}
                            alt={cert.title}
                            className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-purple-500/20 flex items-center justify-center">
                            <FaCertificate className="text-purple-400 text-4xl" />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(certifications.length / 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition ${
                  currentSlide === index ? 'bg-purple-400' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className={`px-4 py-2 rounded-md text-sm transition ${
                isAutoPlaying 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              {isAutoPlaying ? 'Pause Auto-play' : 'Start Auto-play'}
            </button>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl font-semibold text-center text-pink-400 mb-8">Achievements</h3>
        
        {/* Single Achievement Slideshow */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevAchievement}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-purple-600/80 hover:bg-purple-700 text-white p-4 rounded-full transition"
          >
            <FaChevronLeft className="text-xl" />
          </button>
          <button
            onClick={nextAchievement}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-purple-600/80 hover:bg-purple-700 text-white p-4 rounded-full transition"
          >
            <FaChevronRight className="text-xl" />
          </button>

          {/* Single Achievement Display - Split Layout */}
          <motion.div
            key={currentAchievement}
            className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden cursor-pointer flex flex-col md:flex-row"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            onClick={() => openModal(achievements[currentAchievement])}
          >
            {/* Left: Achievement Image */}
            <div className="md:w-1/2 w-full h-72 md:h-auto flex items-center justify-center bg-black/10">
              {achievements[currentAchievement].image ? (
                <img
                  src={achievements[currentAchievement].image}
                  alt={achievements[currentAchievement].alt}
                  className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-purple-500/20 flex items-center justify-center">
                  <div className="text-center">
                    {achievements[currentAchievement].icon}
                    <p className="text-white mt-4 text-xl">{achievements[currentAchievement].title}</p>
                  </div>
                </div>
              )}
              {/* Achievement Counter */}
              <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="text-white text-sm font-medium">
                  {currentAchievement + 1} / {achievements.length}
                </span>
              </div>
            </div>
            {/* Right: Achievement Info */}
            <div className="md:w-1/2 w-full p-8 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  {achievements[currentAchievement].icon}
                </div>
                <span className="text-sm text-purple-400 bg-purple-500/20 px-3 py-1 rounded-full">
                  {achievements[currentAchievement].year}
                </span>
              </div>
              <h4 className="text-2xl font-bold text-pink-400 mb-3">{achievements[currentAchievement].title}</h4>
              <p className="text-gray-300 text-lg leading-relaxed">{achievements[currentAchievement].description}</p>
            </div>
          </motion.div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {achievements.map((_, index) => (
              <button
                key={index}
                onClick={() => goToAchievement(index)}
                className={`w-3 h-3 rounded-full transition ${
                  currentAchievement === index ? 'bg-purple-400' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsAchievementAutoPlaying(!isAchievementAutoPlaying)}
              className={`px-6 py-2 rounded-md text-sm transition ${
                isAchievementAutoPlaying 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-gray-600 hover:bg-gray-700 text-white'
              }`}
            >
              {isAchievementAutoPlaying ? 'Pause Auto-play' : 'Start Auto-play'}
            </button>
          </div>
        </div>
      </div>

      {/* Co-Curricular Activities */}
      <div className="max-w-6xl mx-auto mt-16">
        <motion.h3
          className="text-3xl font-bold text-center text-pink-400 mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Co-Curricular Activities
        </motion.h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Paper Presentation */}
          <motion.div
            className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-purple-500/30 rounded-full flex items-center justify-center">
                <FaChalkboardTeacher className="text-purple-300 text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-pink-400 mb-2">Paper Presentation Competition</h4>
                <p className="text-gray-300 text-sm leading-relaxed">Participated in Paper presentation competition at EQUINOX, showcasing research and presentation skills</p>
                <span className="inline-block mt-2 text-xs text-purple-300 bg-purple-500/20 px-2 py-1 rounded-full">Academic Excellence</span>
              </div>
            </div>
          </motion.div>

          {/* Workshops */}
          <motion.div
            className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500/30 rounded-full flex items-center justify-center">
                <FaLaptopCode className="text-blue-300 text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-pink-400 mb-2">Technical Workshops</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-2">Attended multiple workshops to enhance technical skills:</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  <span className="text-xs text-blue-300 bg-blue-500/20 px-2 py-1 rounded-full flex items-center gap-1">
                    <FaShieldAlt className="text-xs" /> Cyber Security
                  </span>
                  <span className="text-xs text-green-300 bg-green-500/20 px-2 py-1 rounded-full flex items-center gap-1">
                    <FaBrain className="text-xs" /> TensorFlow(ML)
                  </span>
                  <span className="text-xs text-yellow-300 bg-yellow-500/20 px-2 py-1 rounded-full flex items-center gap-1">
                    <FaCode className="text-xs" /> Django
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <span className="text-xs text-red-300 bg-red-500/20 px-2 py-1 rounded-full flex items-center gap-1">
                    <FaRocket className="text-xs" /> Generative AI
                  </span>
                  <span className="text-xs text-orange-300 bg-orange-500/20 px-2 py-1 rounded-full flex items-center gap-1">
                    <FaCode className="text-xs" /> Java REST API
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Technical Events */}
          <motion.div
            className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-green-500/30 rounded-full flex items-center justify-center">
                <FaRocket className="text-green-300 text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-pink-400 mb-2">Technical Events & Hackathons</h4>
                <p className="text-gray-300 text-sm leading-relaxed">Actively participated in various technical events and hackathons to enhance problem-solving abilities and stay updated with latest technologies</p>
                <span className="inline-block mt-2 text-xs text-green-300 bg-green-500/20 px-2 py-1 rounded-full">Problem Solving</span>
              </div>
            </div>
          </motion.div>

          {/* Leadership */}
          <motion.div
            className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-orange-500/30 rounded-full flex items-center justify-center">
                <FaUsers className="text-orange-300 text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-pink-400 mb-2">Project Leadership</h4>
                <p className="text-gray-300 text-sm leading-relaxed">Successfully led multiple projects, demonstrating strong leadership and technical skills while coordinating team efforts and delivering results</p>
                <span className="inline-block mt-2 text-xs text-orange-300 bg-orange-500/20 px-2 py-1 rounded-full">Leadership</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <FaChalkboardTeacher className="text-purple-400 text-2xl mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">1+</div>
            <div className="text-xs text-gray-400">Presentations</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <FaLaptopCode className="text-blue-400 text-2xl mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">5+</div>
            <div className="text-xs text-gray-400">Workshops</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <FaRocket className="text-green-400 text-2xl mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">3+</div>
            <div className="text-xs text-gray-400">Hackathons</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-xl border border-white/10">
            <FaProjectDiagram className="text-orange-400 text-2xl mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">5+</div>
            <div className="text-xs text-gray-400">Projects Led</div>
          </div>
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
                <img
                  src={selectedCert.image}
                  alt={selectedCert.alt || selectedCert.title}
                  className="w-full max-h-96 object-contain rounded-lg mb-4"
                />
                <h3 className="text-2xl font-semibold text-pink-400 mb-2">{selectedCert.title}</h3>
                {selectedCert.issuer && (
                  <p className="text-gray-300 mb-2">{selectedCert.issuer}</p>
                )}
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
