import React from "react";
import { motion } from "framer-motion";
import { workData } from "../assets/assets";

const Work = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
      id="experience"
      className="py-20 bg-dark-100"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Work <span className="text-purple">Experience</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          My professional journey so far
        </p>
        <div className="max-w-3xl mx-auto">
          <div className="space-y-12">
            {workData.map((data, index) => (
              <div
                key={index}
                className="
      relative pl-16 min-h-[80px]
      cursor-pointer
      before:content-['']
      before:absolute before:left-6 before:top-0
      before:w-[2px] before:h-full
      before:bg-purple-500
      before:block
    "
              >
                {/* timeline dot */}
                <div className="absolute left-[14px] top-0 w-6 h-6 rounded-full bg-purple-500 z-10"></div>

                {/* content box */}
                <div className="bg-dark-300 p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold">{data.role}</h3>
                    <span className="px-3 py-1 bg-purple/20 text-purple rounded-full text-xs md:text-sm">
                      {data.duration}
                    </span>
                  </div>
                  <p className="text-gray-400 mb-2">{data.company}</p>
                  <p className="text-gray-300">{data.description}</p>
                  {/* <h3 className="text-lg font-semibold text-white">
                    {data.role}
                  </h3>
                  <p className="text-purple-400">{data.company}</p>
                  <p className="text-gray-400 text-sm">{data.duration}</p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Work;
