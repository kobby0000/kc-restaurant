import React, { useRef } from 'react';
import "./About.css";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { motion, useScroll, useTransform } from 'framer-motion';
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop.jsx";


const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax effect - left moves slower, right moves faster
  const leftY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const flipVariants = {
    hidden: { 
      opacity: 0, 
      rotateY: 60,
      scale: 0.9
    },
    visible: (custom) => ({
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: custom * 0.1,
        ease: "easeOut"
      }
    }),
    exit: {
      opacity: 0,
      rotateY: -10,
      scale: 0.9,
      transition: { duration: 0.6 }
    }
  };

  return (
    <>
      <section id="about_showcase">
        <div className="about_showcase_wrapper">
          <h1>Our Story</h1>
          <a href="#about_history">
            <MdKeyboardDoubleArrowDown className='arrow' />
          </a>
        </div>
      </section>
      <section id="about_history" ref={containerRef}>
        <div className="about_history_wrapper container ">
          <motion.div 
            className="left container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={0}
            viewport={{ once: false, amount: 0.3 }}
            // style={{ y: leftY, rotateZ: leftRotate }}
          >
            <h2>Our History</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui labore tenetur laborum rerum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, nemo. Aspernatur ullam reiciendis consequatur atque eos facere tenetur odio asperiores quisquam, obcaecati culpa laboriosam unde possimus exercitationem enim vitae temporibus!</p>
          </motion.div>
          <motion.div 
            className="right container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={1}
            viewport={{ once: false, amount: 0.3 }}
             style={{ y: rightY, rotateZ: leftRotate }}
          >
            <img src="/image9.jpg" alt="" />
            <span className='year'>2007</span>
          </motion.div>
        </div>
        <div className="about_history_wrapper container ">
          <motion.div 
            className="right container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={1}
            viewport={{ once: false, amount: 0.3 }}
            style={{ y: rightY, rotateZ: rightRotate }}
          >
          <img src="/image1.jpg" alt="" />
          <span className='year'>2016</span>
          </motion.div>
          <motion.div 
            className="left container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={0}
            viewport={{ once: false, amount: 0.3 }}
            // style={{ y: leftY, rotateZ: leftRotate }}
          >
            {/* <h2>Our History</h2> */}
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui labore tenetur laborum rerum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, nemo. Aspernatur ullam reiciendis consequatur atque eos facere tenetur odio asperiores quisquam, obcaecati culpa laboriosam unde possimus exercitationem enim vitae temporibus!</p>
          </motion.div>
        </div>
        <div className="about_history_wrapper container ">
          <motion.div 
            className="left container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={0}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* <h2>Our History</h2> */}
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui labore tenetur laborum rerum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, nemo. Aspernatur ullam reiciendis consequatur atque eos facere tenetur odio asperiores quisquam, obcaecati culpa laboriosam unde possimus exercitationem enim vitae temporibus!</p>
          </motion.div>
          <motion.div 
            className="right container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={1}
            viewport={{ once: false, amount: 0.3 }}
            style={{ y: rightY, rotateZ: rightRotate }}
          >
            <img src="/image8.jpg" alt="" />
            <span className='year'>2020</span>
          </motion.div>
        </div>
        <div className="about_history_wrapper container ">
          <motion.div 
            className="left container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={1}
            viewport={{ once: false, amount: 0.3 }}
            style={{ y: leftY, rotateZ: leftRotate }}
          >
            <img src="/image7.jpg" alt="" />
            <span className='year'>2023</span>
          </motion.div>
          <motion.div 
            className="right container"
            initial="hidden"
            whileInView="visible"
            exit="exit"
            variants={flipVariants}
            custom={0}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* <h2>Our History</h2> */}
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui labore tenetur laborum rerum.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod, nemo. Aspernatur ullam reiciendis consequatur atque eos facere tenetur odio asperiores quisquam, obcaecati culpa laboriosam unde possimus exercitationem enim vitae temporibus!</p>
          </motion.div>
        </div>
      </section>

      <section id="about_opening">
        <div className="about_opening_wrapper container">

        </div>
      </section>
      <ScrollToTop />
    </>
  )
}

export default About