import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { useIsDesktop } from "../hooks/useIsDesktop";
import { fadeIn, textVariant } from "../utils/motion";

const cardVariants = (delay) => ({
  hidden: { y: 36, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      duration: 0.6,
      delay,
    },
  },
});

const ProjectCard = ({
  index,
  slug,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_link,
  status_badge,
  isDesktop,
}) => {
  const navigate = useNavigate();

  const openProjectPage = () => {
    if (slug) navigate(`/projects/${slug}`);
  };

  const CardShell = isDesktop ? Tilt : "div";
  const cardShellProps = isDesktop
    ? { options: { max: 45, scale: 1, speed: 450 } }
    : {};

  return (
    <motion.div
      variants={cardVariants(isDesktop ? (index % 3) * 0.12 : 0.05)}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, amount: 0.08 }}
      className='h-full'
    >
      <CardShell
        {...cardShellProps}
        className='bg-tertiary border border-[#2A2A2A] hover:border-[#FF6A13] transition-colors p-5 rounded-2xl w-full h-full flex flex-col justify-between cursor-pointer'
      >
        <div
          role='link'
          tabIndex={0}
          onClick={openProjectPage}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openProjectPage();
            }
          }}
          className='flex flex-col justify-between h-full'
        >
          <div>
            <div className='relative w-full aspect-video bg-[#0A0A0A] rounded-2xl overflow-hidden'>
              <img
                src={image}
                alt={name}
                loading='lazy'
                decoding='async'
                className='w-full h-full object-contain rounded-2xl'
              />

              <div className='absolute inset-0 flex justify-end items-start gap-2 p-3 pointer-events-none'>
                {live_link && (
                  <a
                    href={live_link}
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={(e) => e.stopPropagation()}
                    title='Live Demo'
                    aria-label={`${name} Live Demo`}
                    className='pointer-events-auto relative z-20 black-gradient border border-[#2A2A2A] w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:border-[#FF6A13] transition-colors'
                  >
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='w-1/2 h-1/2 text-[#F5F5F5]'
                    >
                      <path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' />
                      <polyline points='15 3 21 3 21 9' />
                      <line x1='10' y1='14' x2='21' y2='3' />
                    </svg>
                  </a>
                )}
                {source_code_link && (
                  <a
                    href={source_code_link}
                    target='_blank'
                    rel='noopener noreferrer'
                    onClick={(e) => e.stopPropagation()}
                    title='Source Code'
                    aria-label={`${name} Source Code`}
                    className='pointer-events-auto relative z-20 black-gradient border border-[#2A2A2A] w-10 h-10 rounded-full flex justify-center items-center cursor-pointer hover:border-[#FF6A13] transition-colors'
                  >
                    <img
                      src={github}
                      alt='source code'
                      className='w-1/2 h-1/2 object-contain'
                    />
                  </a>
                )}
              </div>
            </div>

            <div className='mt-5'>
              <h3 className='text-[#F5F5F5] font-bold text-[24px]'>
                {slug ? (
                  <Link
                    to={`/projects/${slug}`}
                    onClick={(e) => e.stopPropagation()}
                    className='hover:text-[#FF6A13] transition-colors'
                  >
                    {name}
                  </Link>
                ) : (
                  name
                )}
              </h3>
              <p className='mt-2 text-secondary text-[14px]'>{description}</p>
            </div>
          </div>

          {(tags?.length > 0 || status_badge) && (
            <div className='mt-4 pt-2 flex flex-wrap items-center gap-2'>
              {tags.slice(0, 4).map((tag) => (
                <p
                  key={`${name}-${tag.name}`}
                  className={`text-[14px] ${tag.color}`}
                >
                  #{tag.name}
                </p>
              ))}
              {status_badge && (
                <span className='text-[12px] text-secondary bg-[#0A0A0A] border border-[#2A2A2A] rounded-full px-2.5 py-0.5'>
                  {status_badge}
                </span>
              )}
            </div>
          )}
        </div>
      </CardShell>
    </motion.div>
  );
};

const Works = () => {
  const isDesktop = useIsDesktop();

  return (
    <>
      <motion.div
        variants={textVariant()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.2 }}
      >
        <p className={`${styles.sectionSubText}`}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 0.8)}
          initial='hidden'
          whileInView='show'
          viewport={{ once: true, amount: 0.2 }}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Featured backend and full-stack projects built with ASP.NET Core,
          PostgreSQL, SQL Server, Clean Architecture, and CQRS — from an
          attendance SaaS and clinic management system to an e-commerce store,
          learning platform, inventory microservice, and dive center platform.
        </motion.p>
      </div>

      <div className='mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-7'>
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${project.slug || index}`}
            index={index}
            isDesktop={isDesktop}
            {...project}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
