import React, { lazy, Suspense } from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { useIsDesktop } from "../hooks/useIsDesktop";

const BallCanvas = lazy(() => import("./canvas/Ball"));

const Tech = () => {
  const isDesktop = useIsDesktop();

  return (
    <div className='flex flex-row flex-wrap justify-center gap-10'>
      {technologies.map((technology) => (
        <div className='w-28 h-28' key={technology.name}>
          {isDesktop ? (
            <Suspense fallback={null}>
              <BallCanvas icon={technology.icon} />
            </Suspense>
          ) : (
            <div
              title={technology.name}
              className='w-full h-full rounded-full bg-[#F5F5F5] border-2 border-[#FF6A13] flex items-center justify-center p-5 shadow-card'
            >
              <img
                src={technology.icon}
                alt={technology.name}
                loading='lazy'
                decoding='async'
                className='w-full h-full object-contain'
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
