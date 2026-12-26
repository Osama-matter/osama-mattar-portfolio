import React, { lazy, Suspense } from "react";

import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { useIsDesktop } from "../hooks/useIsDesktop";

const BallCanvas = lazy(() => import("./canvas/Ball"));

const Tech = () => {
  const isDesktop = useIsDesktop();

  return (
    <div className='flex flex-row flex-wrap justify-center gap-x-10 gap-y-8'>
      {technologies.map((technology) => (
        <div
          className='w-28 flex flex-col items-center'
          key={technology.name}
        >
          <div className='w-28 h-28'>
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
          <p className='mt-2 text-center text-[12px] font-medium text-secondary'>
            {technology.name}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "");
