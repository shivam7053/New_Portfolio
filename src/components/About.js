import React from 'react';
import { Container, Text, Title, Group, Box } from '@mantine/core'; // Import Mantine components
import aboutPic from '../assets/about.jpg'; // Replace with your image
import { motion } from 'framer-motion';
import collegeLogo from '../assets/college-logo.png';
import aboutBackground from '../assets/about-background.jpg';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import '@mantine/core/styles.css'; // Ensure Mantine styles are imported if not already in App.js

function About() {
  return (
    <Box 
      component="section" 
      id="about" 
      mih="100vh"
      style={{ 
        backgroundImage: `url(${aboutBackground})`, 
        backgroundSize: 'cover',
        padding: '80px 0', // Keep internal padding for section content
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container fluid style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Group justify="center" mb="md">
        <motion.img 
          src={aboutPic} 
          alt="About" 
          style={{ width: '150px', borderRadius: '50%' }}
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
        />
        <motion.img 
          src={collegeLogo} 
          alt="College Logo" 
          style={{ width: '150px', marginInline: '20px', borderRadius: '50%' }}
          initial={{ opacity: 0, scale: 0.8 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
        />
        <motion.h2 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }} 
        >
          <Title order={2}>Hey I am ShivamKoli</Title>
        </motion.h2>
        </Group>
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          <Text size="lg" mb="sm">MAIT (ipu) 2025 , A MERN stack , React Native , Flask Developer And A Machine Learning Researcher</Text>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
         <FontAwesomeIcon icon={faEnvelope} style={{ marginRight: '8px' }} />
           shivamkoli7053@gmail.com
        </motion.div>
      </Container>
    </Box>
  );
}

export default About;
