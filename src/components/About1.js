import React from 'react';
import { motion } from 'framer-motion';
import profile from '../assets/photo.jpeg';

import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGit, FaGithub, FaFigma, FaPython, FaJava
} from 'react-icons/fa';
import {
  SiTailwindcss, SiFirebase, SiMongodb, SiCanva, SiMysql,
  SiExpress, SiFlask, SiPandas, SiNumpy, SiTensorflow,
  SiPostman, SiRender, SiTableau, SiAws
} from 'react-icons/si';

function About() {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >
      {/* Heading */}
      <motion.h2
        className="text-4xl font-bold text-center text-purple-400 mb-12"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        About Me
      </motion.h2>

      {/* Profile + Bio */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="rounded-full overflow-hidden w-60 h-62 border-4 border-purple-500 shadow-lg">
            <img
              src={profile}
              alt="Harshada Kahandal"
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-semibold mb-4 text-pink-400">
            Hello! I'm Harshada Kahandal
          </h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            I am a Computer Engineer with a passion for creating innovative solutions that make a difference. 
            With expertise in web development, Android development, and data science, I enjoy building practical, 
            user-friendly applications. My goal is to become a valuable asset to organizations through smart work, 
            sincerity, and determination while aligning with company goals and enhancing my skills to contribute 
            meaningfully to shared success.
          </p>
        </motion.div>
      </div>

      {/* Tech Stack */}
      <div className="mt-16 max-w-6xl mx-auto">
        <h4 className="text-2xl font-semibold text-center text-pink-400 mb-10">Tech Stack</h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
          {/* Programming Languages */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:scale-105 transition text-center">
            <h5 className="text-purple-300 font-semibold text-lg mb-4">Programming Languages</h5>
            <div className="grid grid-cols-3 gap-4 justify-items-center">
              <div className="flex flex-col items-center">
                <FaPython className="text-yellow-300 text-3xl" />
                <span className="text-sm mt-1">Python</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl text-blue-400 font-bold">C++</span>
                <span className="text-sm mt-1">C++</span>
              </div>
              <div className="flex flex-col items-center">
                <FaJava className="text-orange-500 text-3xl" />
                <span className="text-sm mt-1">Java</span>
              </div>
              <div className="flex flex-col items-center">
                <SiMysql className="text-blue-600 text-3xl" />
                <span className="text-sm mt-1">SQL</span>
              </div>
              <div className="flex flex-col items-center">
                <FaJs className="text-yellow-300 text-3xl" />
                <span className="text-sm mt-1">JavaScript</span>
              </div>
            </div>
          </div>

          {/* Web Development */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:scale-105 transition text-center">
            <h5 className="text-purple-300 font-semibold text-lg mb-4">Web Development</h5>
            <div className="grid grid-cols-3 gap-4 justify-items-center">
              <div className="flex flex-col items-center">
                <FaHtml5 className="text-orange-500 text-3xl" />
                <span className="text-sm mt-1">HTML</span>
              </div>
              <div className="flex flex-col items-center">
                <FaCss3Alt className="text-blue-500 text-3xl" />
                <span className="text-sm mt-1">CSS</span>
              </div>
              <div className="flex flex-col items-center">
                <FaReact className="text-cyan-400 text-3xl" />
                <span className="text-sm mt-1">React.js</span>
              </div>
              <div className="flex flex-col items-center">
                <FaNodeJs className="text-green-500 text-3xl" />
                <span className="text-sm mt-1">Node.js</span>
              </div>
              <div className="flex flex-col items-center">
                <SiExpress className="text-gray-300 text-3xl" />
                <span className="text-sm mt-1">Express.js</span>
              </div>
              <div className="flex flex-col items-center">
                <SiMongodb className="text-green-600 text-3xl" />
                <span className="text-sm mt-1">MongoDB</span>
              </div>
            </div>
          </div>

          {/* Tools & Frameworks */}
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:scale-105 transition text-center">
            <h5 className="text-purple-300 font-semibold text-lg mb-4">Tools & Frameworks</h5>
            <div className="grid grid-cols-3 gap-4 justify-items-center">
              <div className="flex flex-col items-center">
                <FaGit className="text-orange-500 text-3xl" />
                <span className="text-sm mt-1">Git</span>
              </div>
              <div className="flex flex-col items-center">
                <FaGithub className="text-white text-3xl" />
                <span className="text-sm mt-1">GitHub</span>
              </div>
              <div className="flex flex-col items-center">
                <SiPostman className="text-orange-400 text-3xl" />
                <span className="text-sm mt-1">Postman</span>
              </div>
              <div className="flex flex-col items-center">
                <SiRender className="text-blue-400 text-3xl" />
                <span className="text-sm mt-1">Render</span>
              </div>
              <div className="flex flex-col items-center">
                <SiTableau className="text-blue-600 text-3xl" />
                <span className="text-sm mt-1">Tableau</span>
              </div>
              <div className="flex flex-col items-center">
                <SiAws className="text-orange-500 text-3xl" />
                <span className="text-sm mt-1">AWS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Data Science & ML */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:scale-105 transition text-center">
            <h5 className="text-purple-300 font-semibold text-lg mb-4">Data Science & Machine Learning</h5>
            <div className="grid grid-cols-5 gap-4 justify-items-center">
              <div className="flex flex-col items-center">
                <SiFlask className="text-gray-300 text-3xl" />
                <span className="text-sm mt-1">Flask</span>
              </div>
              <div className="flex flex-col items-center">
                <SiPandas className="text-blue-500 text-3xl" />
                <span className="text-sm mt-1">Pandas</span>
              </div>
              <div className="flex flex-col items-center">
                <SiNumpy className="text-blue-600 text-3xl" />
                <span className="text-sm mt-1">NumPy</span>
              </div>
              <div className="flex flex-col items-center">
                <SiTensorflow className="text-orange-500 text-3xl" />
                <span className="text-sm mt-1">TensorFlow</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl text-blue-400 font-bold">M</span>
                <span className="text-sm mt-1">Matplotlib</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About; 