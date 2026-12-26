import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Logo from "../components/Logo";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import {
  getProjectBySlug,
  hasProjectImage,
  homeProjectSlugs,
  projectPages,
} from "../constants/projectPages";

const ProjectDetail = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const project = getProjectBySlug(slug);

  const [hiddenImages, setHiddenImages] = useState({});
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setHiddenImages({});
    setLightboxSrc(null);

    const descEl = document.querySelector('meta[name="description"]');
    const robotsEl = document.querySelector('meta[name="robots"]');
    if (project) {
      document.title = `${project.title} | Osama Mattar`;
      if (descEl) descEl.setAttribute("content", project.summary);
      if (robotsEl) robotsEl.setAttribute("content", "index, follow");
    } else {
      document.title = "Project Not Found | Osama Mattar";
      if (descEl) {
        descEl.setAttribute(
          "content",
          "The requested project page could not be found."
        );
      }
      if (robotsEl) robotsEl.setAttribute("content", "noindex, nofollow");
    }
  }, [slug, project]);

  useEffect(() => {
    if (!lightboxSrc) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxSrc(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxSrc]);

  const markHidden = (src) => {
    setHiddenImages((prev) => ({ ...prev, [src]: true }));
  };

  if (!project) {
    return (
      <div className='min-h-screen bg-primary text-[#F5F5F5]'>
        <Navbar />
        <main className={`${styles.padding} max-w-4xl mx-auto pt-36 pb-24`}>
          <div className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-8 sm:p-12'>
            <Logo
              variant='outline'
              size={72}
              alt=''
              className='mb-6 opacity-80'
            />
            <p className={styles.sectionSubText}>404</p>
            <h1 className={`${styles.sectionHeadText} mt-2`}>
              Project not found.
            </h1>
            <p className='mt-4 text-secondary text-[16px] leading-[28px]'>
              No project matched the path <span className='text-[#F5F5F5]'>{pathname}</span>.
            </p>
            <div className='mt-8'>
              <Link
                to='/#projects'
                className='inline-block bg-[#FF6A13] text-[#0A0A0A] font-semibold text-[15px] px-5 py-3 rounded-xl hover:bg-[#ff8138] transition-colors'
              >
                Back to projects
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const orderedSlugs = homeProjectSlugs.includes(project.slug)
    ? homeProjectSlugs
    : projectPages.map((p) => p.slug);
  const currentIndex = orderedSlugs.indexOf(project.slug);
  const nextSlug = orderedSlugs[(currentIndex + 1) % orderedSlugs.length];
  const nextProject = getProjectBySlug(nextSlug);

  const coverPath =
    project.cover && hasProjectImage(`/projects/${project.slug}/${project.cover}`)
      ? `/projects/${project.slug}/${project.cover}`
      : null;
  const visibleGallery = (project.gallery || []).filter((img) => {
    const src = `/projects/${project.slug}/${img.name}`;
    return hasProjectImage(src) && !hiddenImages[src];
  });

  return (
    <div className='min-h-screen bg-primary text-[#F5F5F5]'>
      <Navbar />

      <main className={`${styles.padding} max-w-5xl mx-auto pt-32 pb-24`}>
        {/* 1. Title and summary */}
        <motion.div variants={textVariant()} initial='hidden' animate='show'>
          <p className={styles.sectionSubText}>Project Case Study</p>
          <h1 className={`${styles.sectionHeadText} mt-2`}>{project.title}</h1>
          <p className='mt-4 text-secondary text-[18px] leading-[30px] max-w-3xl'>
            {project.summary}
          </p>
          {project.status && (
            <p className='mt-4 text-[14px] text-secondary bg-tertiary border border-[#2A2A2A] rounded-xl px-4 py-3 max-w-3xl'>
              {project.status}
            </p>
          )}
        </motion.div>

        {/* 2. Links */}
        {(project.liveUrl || project.codeUrl || project.videoUrl) && (
          <div className='mt-6 flex flex-wrap gap-4'>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noreferrer'
                className='bg-[#FF6A13] text-[#0A0A0A] font-semibold text-[15px] px-5 py-3 rounded-xl hover:bg-[#ff8138] transition-colors'
              >
                Live Demo
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target='_blank'
                rel='noreferrer'
                className='bg-[#FF6A13] text-[#0A0A0A] font-semibold text-[15px] px-5 py-3 rounded-xl hover:bg-[#ff8138] transition-colors'
              >
                Watch Demo Video
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target='_blank'
                rel='noreferrer'
                className='bg-tertiary border border-[#2A2A2A] text-[#F5F5F5] font-semibold text-[15px] px-5 py-3 rounded-xl hover:border-[#FF6A13] transition-colors'
              >
                GitHub Repository
              </a>
            )}
          </div>
        )}

        {/* 3. Cover */}
        {coverPath && !hiddenImages[coverPath] && (
          <motion.div
            variants={fadeIn("up", "tween", 0.1, 0.5)}
            initial='hidden'
            animate='show'
            className='mt-10'
          >
            <img
              src={coverPath}
              alt={`${project.title} cover`}
              onError={() => markHidden(coverPath)}
              onClick={() => {
                setLightboxSrc(coverPath);
                setLightboxAlt(`${project.title} cover`);
              }}
              className='w-full max-h-[540px] object-contain bg-[#0A0A0A] rounded-2xl border border-[#2A2A2A] cursor-zoom-in'
            />
          </motion.div>
        )}

        <div className='mt-12 space-y-10'>
          {/* 4. Problem */}
          {project.problem && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                Problem
              </h2>
              <p className='mt-3 text-[#F5F5F5] text-[16px] leading-[28px]'>
                {project.problem}
              </p>
            </section>
          )}

          {/* 5. Story */}
          {project.story && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                Story
              </h2>
              <p className='mt-3 text-[#F5F5F5] text-[16px] leading-[28px]'>
                {project.story}
              </p>
            </section>
          )}

          {/* 6. Solution */}
          {project.solution && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                Solution
              </h2>
              <p className='mt-3 text-[#F5F5F5] text-[16px] leading-[28px]'>
                {project.solution}
              </p>
              {project.uxDecision && (
                <p className='mt-4 pt-4 border-t border-[#2A2A2A] text-secondary text-[15px] leading-[26px]'>
                  <span className='text-[#FF6A13] font-semibold'>
                    UX decision:{" "}
                  </span>
                  {project.uxDecision}
                </p>
              )}
            </section>
          )}

          {/* 7. Challenges */}
          {project.challenges && project.challenges.length > 0 && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                Challenges
              </h2>
              <ol className='mt-4 space-y-5 list-decimal ml-5'>
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge.title}
                    className='text-[#F5F5F5] text-[16px] leading-[28px] pl-1'
                  >
                    <span className='font-semibold'>{challenge.title}</span>{" "}
                    <span className='text-secondary'>{challenge.detail}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Demo Video */}
          {project.videoEmbedUrl && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
                <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                  Demo Video
                </h2>
                {project.videoUrl && (
                  <a
                    href={project.videoUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='text-[13px] text-secondary hover:text-[#FF6A13] transition-colors'
                  >
                    Open in Google Drive &rarr;
                  </a>
                )}
              </div>
              <div className='w-full aspect-video rounded-xl overflow-hidden border border-[#2A2A2A] bg-primary'>
                <iframe
                  src={project.videoEmbedUrl}
                  title={`${project.title} demo video`}
                  allow='autoplay; fullscreen'
                  allowFullScreen
                  className='w-full h-full border-0'
                />
              </div>
            </section>
          )}

          {/* 8. Gallery */}
          {visibleGallery.length > 0 && (
            <section>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider mb-4'>
                Gallery
              </h2>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                {visibleGallery.map((img) => {
                  const src = `/projects/${project.slug}/${img.name}`;
                  return (
                    <figure
                      key={src}
                      className='bg-tertiary border border-[#2A2A2A] rounded-2xl overflow-hidden'
                    >
                      <img
                        src={src}
                        alt={`${project.title} — ${img.label}`}
                        onError={() => markHidden(src)}
                        onClick={() => {
                          setLightboxSrc(src);
                          setLightboxAlt(`${project.title} — ${img.label}`);
                        }}
                        className='w-full aspect-video object-contain bg-[#0A0A0A] cursor-zoom-in'
                      />
                      <figcaption className='px-4 py-3 text-[14px] text-secondary border-t border-[#2A2A2A]'>
                        {img.label}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          {/* 9. Stack */}
          {project.stack && project.stack.length > 0 && (
            <section className='bg-tertiary border border-[#2A2A2A] rounded-2xl p-6 sm:p-8'>
              <h2 className='text-[#FF6A13] text-[14px] font-semibold uppercase tracking-wider'>
                Stack
              </h2>
              <div className='mt-4 flex flex-wrap gap-3'>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className='bg-primary border border-[#2A2A2A] text-[#FF6A13] text-[14px] font-medium px-4 py-2 rounded-xl'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* 10. Back and next project */}
        <div className='mt-14 pt-8 border-t border-[#2A2A2A] flex flex-wrap justify-between items-center gap-4'>
          <Link
            to='/#projects'
            className='bg-tertiary border border-[#2A2A2A] text-[#F5F5F5] font-semibold text-[15px] px-5 py-3 rounded-xl hover:border-[#FF6A13] transition-colors'
          >
            &larr; Back to projects
          </Link>

          {nextProject && nextProject.slug !== project.slug && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className='bg-[#FF6A13] text-[#0A0A0A] font-semibold text-[15px] px-5 py-3 rounded-xl hover:bg-[#ff8138] transition-colors'
            >
              Next: {nextProject.title} &rarr;
            </Link>
          )}
        </div>
      </main>

      <Footer />

      {lightboxSrc && (
        <div
          onClick={() => setLightboxSrc(null)}
          className='fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out'
        >
          <button
            type='button'
            aria-label='Close image preview'
            onClick={() => setLightboxSrc(null)}
            className='absolute top-5 right-5 bg-tertiary border border-[#2A2A2A] text-[#F5F5F5] px-4 py-2 rounded-xl text-[14px] hover:border-[#FF6A13]'
          >
            Close
          </button>
          <img
            src={lightboxSrc}
            alt={lightboxAlt}
            onClick={(e) => e.stopPropagation()}
            className='max-w-full max-h-[90vh] object-contain rounded-xl border border-[#2A2A2A] cursor-default'
          />
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
