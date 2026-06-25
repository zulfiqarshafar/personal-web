import React from "react";
import * as styles from "./about.module.scss";
import personal from "../../images/personal.jpeg";
import { LazyMotion, domAnimation, m } from "framer-motion";

const About = () => {
  return (
    <LazyMotion features={domAnimation}>
      <m.section
        id="about"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
          },
        }}
        viewport={{ once: true, margin: "-190px" }}
      >
        <h2 className="section-heading">About Me</h2>
        <div className={styles.content}>
          <div className={styles.description}>
            <div>
              <p>
                Dedicated Software Engineer experienced in full stack web
                development with expertise in Vue, NodeJS, Python, React
                and many more. Previously worked as a Backend Developer in a
                private company that creates enterprise software and network
                solutions, and specializes in mobile and web applications.
              </p>
              <p>
                I have experience working in a team with role including designing
                interface, developing and maintaining web applications based on
                user requirements, and writing technical documentation.
              </p>
              <p>
                Driven by my curiosity, I am continuously growing and learning
                web development, software engineering, and user interface design.
                Also eager to acquire new technologies and skills in the
                ever-evolving field of web development.
              </p>
              <p>Some of my skills including:</p>
            </div>
            <ul className={styles.skillList}>
              <li>Vue JS</li>
              <li>React JS</li>
              <li>Tailwind CSS</li>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>PHP</li>
              <li>Laravel</li>
              <li>Python</li>
              <li>Django</li>
              <li>Django Rest Framework</li>
              <li>MySQL</li>
              <li>PostgreSQL</li>
              <li>MongoDB</li>
            </ul>
          </div>
          <div className={styles.imageContainer}>
            <div className={styles.imageWrapper}>
              <img src={personal} alt="About me" />
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
};

export default About;
