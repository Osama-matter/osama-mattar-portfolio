import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import Logo from "./Logo";

const Hero = () => {
  return (
    <section className='relative w-full md:h-screen min-h-screen mx-auto flex flex-col md:block pt-28 pb-10 md:pt-0 md:pb-0 overflow-x-hidden'>
      <div
        className={`relative md:absolute md:inset-0 md:top-[120px] z-10 pointer-events-none max-w-7xl mx-auto w-full ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5 shrink-0'>
          <div className='w-5 h-5 rounded-full bg-[#FF6A13]' />
          <div className='w-1 sm:h-80 h-40 violet-gradient' />
        </div>

        <div className='min-w-0 flex-1'>
          <h1 className={`${styles.heroHeadText} text-[#F5F5F5]`}>
            Hi, I'm <span className='text-[#FF6A13]'>Osama</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-[#F5F5F5]`}>
            I build secure backend systems <br className='sm:block hidden' />
            with ASP.NET Core and SQL Server
          </p>

          <div className='mt-6 flex flex-wrap gap-3 sm:gap-4 pointer-events-auto'>
            <a
              href='#projects'
              className='bg-[#FF6A13] text-[#0A0A0A] font-semibold text-[14px] sm:text-[15px] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl hover:bg-[#ff8138] transition-colors'
            >
              View projects
            </a>
            <a
              href='/Osama_Mattar_Resume%202026.pdf'
              download='Osama_Mattar_Resume 2026.pdf'
              className='bg-[#151515] border border-[#2A2A2A] text-[#F5F5F5] font-semibold text-[14px] sm:text-[15px] px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl hover:border-[#FF6A13] transition-colors'
            >
              Download CV
            </a>
          </div>
        </div>

        <div className='hidden lg:flex items-center justify-center shrink-0 pt-4'>
          <Logo
            variant='full'
            size={112}
            animate='float'
            alt='Osama Mattar isometric cube logo'
          />
        </div>
      </div>

      <div className='relative w-full h-[300px] xs:h-[340px] sm:h-[380px] md:h-full md:absolute md:inset-0 mt-6 md:mt-0'>
        <ComputersCanvas />
      </div>

      <div className='relative md:absolute md:bottom-10 mt-4 md:mt-0 z-10 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-[#2A2A2A] flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-[#FF6A13] mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
