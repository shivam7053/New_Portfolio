import React from 'react';
import { Container } from 'react-bootstrap';
import aboutPic from '../assets/about.jpg';
import { motion } from 'framer-motion';
import collegeLogo from '../assets/college-logo.png';
import aboutBackground from '../assets/about-background.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

function About() {
  return (
    <section
      id="about"
      className="d-flex flex-column align-items-center text-center min-vh-100 bg-light"
      style={{
        backgroundImage: `url(${aboutBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        paddingTop: '40px',
      }}
    >
      <Container>
        <motion.img
          src={aboutPic}
          alt="Shivam Koli"
          className="img-fluid rounded-circle mb-4"
          style={{ width: '150px' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.img
          src={collegeLogo}
          alt="MAIT College Logo"
          className="img-fluid rounded-circle mb-4"
          style={{ width: '150px', marginInline: '20px' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I’m Shivam Koli 👋
        </motion.h2>

        <motion.h5
          className="mt-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          B.Tech graduate from  <strong>MAIT (GGSIPU)</strong>, Batch of 2025
        </motion.h5>

        <motion.p
          className="mt-3 px-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          I am a <strong>Full-Stack Developer</strong> specializing in the
          <strong> MERN stack</strong>, <strong>React Native</strong>, and
          <strong> Flask</strong>. I also work as a
          <strong> Machine Learning Researcher</strong>, focusing on deep learning
          models, GANs, and real-world AI applications.
        </motion.p>

        <motion.h5
          className="mt-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <FontAwesomeIcon icon={faEnvelope} style={{ marginRight: '8px' }} />
          shivamkoli7053@gmail.com
        </motion.h5>
      </Container>
    </section>
  );
}

export default About;
