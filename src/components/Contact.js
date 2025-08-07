import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-b from-black via-gray-900 to-black text-white"
    >
      {/* 🔹 Section Heading */}
      <motion.h2
        className="text-4xl font-bold text-center text-purple-400 mb-8"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Get in Touch
      </motion.h2>

      {/* 📞 Contact Information */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Details */}
          <motion.div
            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <FaPhone className="text-purple-400 text-xl" />
                <span className="text-gray-300">+91 7020385925</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-purple-400 text-xl" />
                <span className="text-gray-300">harshadakahandal12@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-purple-400 text-xl" />
                <span className="text-gray-300">Nashik, Maharashtra</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaLinkedin className="text-purple-400 text-xl" />
                <a 
                  href="https://www.linkedin.com/in/harshadakahandal" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-300 hover:text-pink-400 transition"
                >
                  linkedin.com/in/harshadakahandal
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <FaGithub className="text-purple-400 text-xl" />
                <a 
                  href="https://github.com/harshadak-30" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-gray-300 hover:text-pink-400 transition"
                >
                  github.com/harshadak-30
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-pink-400 mb-6">Send Message</h3>
            <p className="text-gray-300 text-sm mb-6">
              Have a project, collaboration, or just want to say hi? Feel free to drop a message!
            </p>

            <form
              action="https://formsubmit.co/harshadakahandal12@gmail.com"
              method="POST"
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="p-3 rounded bg-black/40 border border-white/20 text-white placeholder-gray-400"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="p-3 rounded bg-black/40 border border-white/20 text-white placeholder-gray-400"
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                required
                className="p-3 rounded bg-black/40 border border-white/20 text-white placeholder-gray-400"
              ></textarea>

              {/* Hidden config */}
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_autoresponse" value="Thanks for reaching out Harshada! I'll get back to you soon." />

              <button
                type="submit"
                className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-md transition w-fit"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* 🔗 Social Media Links */}
      <div className="flex justify-center gap-6 text-3xl">
        <a
          href="https://github.com/harshadak-30"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:text-pink-400 transition"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/harshadakahandal"
          target="_blank"
          rel="noreferrer"
          className="text-white hover:text-pink-400 transition"
        >
          <FaLinkedin />
        </a>
        <a
          href="mailto:harshadakahandal12@gmail.com"
          className="text-white hover:text-pink-400 transition"
        >
          <FaEnvelope />
        </a>
      </div>
    </section>
  );
}

export default Contact;
