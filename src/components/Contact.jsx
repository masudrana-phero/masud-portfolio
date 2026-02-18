import React from "react";
import { motion } from "framer-motion";
import { FaDribbble, FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from "react-icons/fa";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="projects"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In <span className="text-purple">Touch</span>{" "}
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16 ">
          Have a project in mind and want to collaborate? let's talk!
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* contact form  */}
          <div>
            <form className="space-y-6">
              {/* name  */}
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  className="w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  placeholder="Your name"
                />
              </div>
              {/* email  */}
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  className="w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none"
                  type="email"
                  placeholder="Your email"
                />
              </div>
              {/* message  */}
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  className="w-full h-40 bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none"
                  type="text"
                  placeholder="Your message"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer"
              >
                send
              </button>
            </form>
          </div>
          {/* contact information  */}
          <div className="space-y-8 ">
            {/* Location  */}
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4 ">
                <FaMapMarkerAlt></FaMapMarkerAlt>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Mirpur-2, Dhaka </p>
              </div>
            </div>
            {/* email  */}
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4 ">
                <FaEnvelope></FaEnvelope>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-gray-400">masudcse91@gmail.com </p>
              </div>
            </div>
            {/* phone  */}
            <div className="flex items-start">
              <div className="text-purple text-2xl mr-4 ">
                <FaPhone></FaPhone>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">+8801705811464</p>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
              <div className="flex space-x-4 ">
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-green-400 hover:bg-green-400 hover:text-white transition duration-300"
                >
                  <FaGithub></FaGithub>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-orange-400 hover:bg-orange-400 hover:text-white transition duration-300"
                >
                  <FaLinkedin></FaLinkedin>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition duration-300"
                >
                  <FaTwitter></FaTwitter>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-pink hover:bg-pink hover:text-white transition duration-300"
                >
                  <FaDribbble></FaDribbble>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
