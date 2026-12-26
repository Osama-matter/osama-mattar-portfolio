import React from "react";
import { Link } from "react-router-dom";

import Logo from "./Logo";
import { styles } from "../styles";
import { contactInfo } from "../constants";

const Footer = () => {
  return (
    <footer className='border-t border-[#2A2A2A] bg-[#0A0A0A]'>
      <div
        className={`${styles.paddingX} py-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4`}
      >
        <Link
          to='/'
          onClick={() => window.scrollTo(0, 0)}
          className='flex items-center gap-2.5 opacity-75 hover:opacity-100 transition-opacity'
        >
          <Logo variant='mono-white' size={24} alt='' />
          <span className='text-[14px] text-secondary font-medium'>
            Osama Mattar <span className='hidden xs:inline'>| Backend Developer</span>
          </span>
        </Link>

        <div className='flex items-center gap-5 text-[13px] text-secondary'>
          <a href={`mailto:${contactInfo.email}`} className='hover:text-[#F5F5F5]'>
            Email
          </a>
          <a
            href={contactInfo.github}
            target='_blank'
            rel='noreferrer'
            className='hover:text-[#F5F5F5]'
          >
            GitHub
          </a>
          <a
            href={contactInfo.linkedin}
            target='_blank'
            rel='noreferrer'
            className='hover:text-[#F5F5F5]'
          >
            LinkedIn
          </a>
          <span className='text-[#525252]'>
            &copy; {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
