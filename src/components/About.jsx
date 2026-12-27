import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import {
  services,
  educationAndCredentials,
  aboutFaq,
} from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='w-full h-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full h-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary border border-[#2A2A2A] rounded-[20px] py-5 px-8 h-full min-h-[260px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt={title}
          loading='lazy'
          decoding='async'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-[#F5F5F5] text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
      >
        I'm Osama Mattar (أسامة مطر), a Computer Science student at Shorouk
        Academy (2024 to 2028 expected) and a backend developer working with
        C#, ASP.NET Core and SQL Server. I have built multi-tenant SaaS, REST
        APIs and payment integrations, and I currently lead an intern team
        building a learning platform.
      </motion.p>

      <motion.ul
        variants={fadeIn("", "", 0.15, 1)}
        className='mt-4 text-secondary text-[15px] max-w-3xl leading-[26px] list-disc ml-5 space-y-1'
      >
        {educationAndCredentials.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </motion.ul>

      <div className='mt-20 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

      <div className='mt-16'>
        <h3 className='text-[#F5F5F5] text-[22px] font-bold'>
          Frequently Asked Questions
        </h3>
        <dl className='mt-5 grid grid-cols-1 md:grid-cols-2 gap-5'>
          {aboutFaq.map((item) => (
            <div
              key={item.question}
              className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-5'
            >
              <dt className='text-[#FF6A13] text-[15px] font-semibold'>
                {item.question}
              </dt>
              <dd className='mt-2 text-secondary text-[14px] leading-[24px]'>
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
