import { motion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";
import Logo from "../components/Logo";

const WATERMARK_SECTIONS = new Set(["about", "projects"]);

const StarWrapper = (Component, idName) =>
  function HOC() {
    const showWatermark = WATERMARK_SECTIONS.has(idName);

    return (
      <motion.section
        variants={staggerContainer()}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.02 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0 overflow-hidden`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        {showWatermark && (
          <div
            aria-hidden='true'
            className='pointer-events-none select-none hidden sm:block absolute top-14 right-8 z-[-1] opacity-[0.04]'
          >
            <Logo variant='outline' size={260} alt='' />
          </div>
        )}

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
