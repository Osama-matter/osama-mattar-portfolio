import React, { lazy, Suspense, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

import { styles } from "../styles";
import { contactInfo, socialLinks } from "../constants";
import { useIsDesktop } from "../hooks/useIsDesktop";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const EarthCanvas = lazy(() => import("./canvas/Earth"));

const Contact = () => {
  const isDesktop = useIsDesktop();
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: contactInfo.name,
          from_email: form.email,
          to_email: contactInfo.email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          toast.success("Thank you. I will get back to you as soon as possible.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          toast.error("Something went wrong. Please try again.");
        }
      );
  };

  return (
    <div
      className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 border border-[#2A2A2A] p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>
        <p className='mt-2 text-secondary text-[15px] leading-[24px]'>
          Hiring a backend developer, or have a project in mind? Send me a message.
        </p>

        <div className='mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-secondary'>
          <a href={`mailto:${contactInfo.email}`} className='hover:text-[#FF6A13]'>
            {contactInfo.email}
          </a>
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target='_blank'
              rel='noreferrer'
              className='hover:text-[#FF6A13]'
            >
              {social.contactLabel}
            </a>
          ))}
          <span>{contactInfo.location}</span>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className='mt-12 flex flex-col gap-8'
        >
          <label className='flex flex-col'>
            <span className='text-[#F5F5F5] font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className='bg-[#0A0A0A] border border-[#2A2A2A] py-4 px-6 placeholder:text-secondary text-[#F5F5F5] rounded-lg outline-none focus:border-[#FF6A13] font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-[#F5F5F5] font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              className='bg-[#0A0A0A] border border-[#2A2A2A] py-4 px-6 placeholder:text-secondary text-[#F5F5F5] rounded-lg outline-none focus:border-[#FF6A13] font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-[#F5F5F5] font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='Tell me about the role or project.'
              className='bg-[#0A0A0A] border border-[#2A2A2A] py-4 px-6 placeholder:text-secondary text-[#F5F5F5] rounded-lg outline-none focus:border-[#FF6A13] font-medium'
            />
          </label>

          <button
            type='submit'
            disabled={loading}
            className='bg-[#FF6A13] py-3 px-8 rounded-xl outline-none w-fit text-[#0A0A0A] font-bold hover:bg-[#ff8138] transition-colors disabled:opacity-60 disabled:cursor-not-allowed'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      {isDesktop && (
        <motion.div
          variants={slideIn("right", "tween", 0.2, 1)}
          className='xl:flex-1 xl:h-auto md:h-[550px]'
        >
          <Suspense fallback={null}>
            <EarthCanvas />
          </Suspense>
        </motion.div>
      )}
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
