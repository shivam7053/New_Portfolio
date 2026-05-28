import React from 'react';
import { motion } from 'framer-motion';
import { Container, Button, Grid, Box } from '@mantine/core'; // Import Mantine components
import {ReactTyped} from 'react-typed'; // Correct import for ReactTyped
import profilePic from '../assets/profile.jpg'; // Replace with your image
import homeBackground from '../assets/home-background.jpg';
import tech1 from '../technology/tech1.png'; // Replace with your technology images
import tech2 from '../technology/tech2.png'; // Replace with your technology images
import tech3 from '../technology/tech3.png'; // Replace with your technology images
import tech4 from '../technology/tech4.png';



function Home() {
  return ( 
    <Box 
      component="section" 
      id="home" 
      mih="100vh" 
      style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        textAlign: 'center', 
        backgroundImage: `url(${homeBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: 'white'
      }}
    >
      <Container>
        <motion.img 
          src={profilePic} 
          alt="Profile" 
          style={{ width: '150px', borderRadius: '50%', marginBottom: '20px' }} // Removed display:block, margin:0 auto as flex container will center
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ duration: 1 }}
        />
        <motion.h1 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          Hey I am ShivamKoli
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          <ReactTyped
            strings={[
              "ML Researcher",
              "Web Developer",
              "App Developer"
            ]}
            typeSpeed={50} // Speed of typing
            backSpeed={30} // Speed of backspacing
            backDelay={1000} // Delay before starting to backspace
            startDelay={500} // Delay before starting typing
            loop={true} // Loop the typing effect
            className="typed-text" // Add a className for styling if needed
          />
        </motion.p>
        <Button component="a" href="/1.pdf" download variant="dark" size="md" mt="md">Download Resume</Button>
      </Container>

      {/* Technology Section */}
      <Box component="section" id="technologies" mt="xl" pb="xl">
        <Container>
          <Grid justify="center">
            <Grid.Col span={{ base: 3, md: 2 }} display="flex" justify="center" mb="md">
              <motion.div
                className="tech-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={tech1}
                  alt="Tech 1"
                  style={{ width: '100%', height: 'auto' }}
                />
              </motion.div>
            </Grid.Col>
            <Grid.Col span={{ base: 3, md: 2 }} display="flex" justify="center" mb="md">
              <motion.div
                className="tech-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={tech2}
                  alt="Tech 2"
                  style={{ width: '100%', height: 'auto' }}
                />
              </motion.div>
            </Grid.Col>
            <Grid.Col span={{ base: 3, md: 2 }} display="flex" justify="center" mb="md">
              <motion.div
                className="tech-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={tech3}
                  alt="Tech 3"
                  style={{ width: '100%', height: 'auto' }}
                />
              </motion.div>
            </Grid.Col>
            <Grid.Col span={{ base: 3, md: 3 }} display="flex" justify="center" mb="md">
              <motion.div
                className="tech-box"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <img
                  src={tech4}
                  alt="Tech 4"
                  style={{ width: '100%', height: 'auto' }}
                />
              </motion.div>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}

export default Home;
