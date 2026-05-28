import React from 'react';
import ProjectCard from './ProjectCard';
import { Container, Grid, Title, Box } from '@mantine/core';
import { motion } from 'framer-motion';
import projectsBackground from '../assets/projects-background.jpg';




// Static project data
const projects = [
  {
    id: 1,
    name: 'Quiz',
    description: 'A Quiz Game',
    imageUrl:require('../components/projects/quiz.png') , // Use the imported image directly
    link: 'https://quiz-reactjs-shivam.netlify.app/',
  },
  {
    id: 2,
    name: 'ML Platform',
    description: 'A Platform to train machine learning models on your dataset',
    imageUrl: require('../components/projects/ml-platform.png'), // Dynamically require the image
    link: 'https://ml-platform-latest.onrender.com/',
  },
  {
    id: 3,
    name: 'Journal',
    description: 'A Journal App',
    imageUrl: require('../components/projects/journal.png'), // Dynamically require
    link: 'https://journal-mern-front.onrender.com/',
  },
  {
    id: 4,
    name: 'Maths Solver',
    description: 'A Maths Solver using custom nn model',
    imageUrl: require('../components/projects/maths.png'),
    link: 'https://maths-solver-1.onrender.com/',
  },
  {
    id: 5,
    name: 'Shivu Store',
    description: 'A simple Ecomm Website',
    imageUrl: require('../components/projects/shivustore.png'),
    link: 'https://shivustore.netlify.app/',
  },
  {
    id: 6,
    name: 'Portfolio-Nextjs',
    description: 'Portfolio using next.js',
    imageUrl: require('../components/projects/Port-Next.png'),
    link: 'https://shivamkoli108.netlify.app/',
  },
  {
    id: 7,
    name: 'RagaVachika-Learning-Platform',
    description: 'Full Flashed Payment, E-mail notification supported, learning platform',
    imageUrl: require('../components/projects/raga.png'),
    link: 'https://ragavachika.netlify.app/',
  },
  {
    id: 8,
    name: 'DailyToolss',
    description: 'Website for ease the office workflow',
    imageUrl: require('../components/projects/dailytool.png'),
    link: 'https://dailytoolsss.netlify.app/',
  },
  {
    id: 9,
    name: 'FreeTestApi',
    description: 'Website of free testing apis',
    imageUrl: require('../components/projects/FreeTestApi.png'),
    link: 'https://freetestapi.netlify.app/',
  },
  {
    id: 10,
    name: 'ShreeTechServices',
    description: 'Website to give the freelancing services',
    imageUrl: require('../components/projects/ShreeTech.png'),
    link: 'https://shreetechservices.netlify.app/',
  },
];


function Projects() {
  return (
    <Box 
      component="section" 
      id="projects" 
      mih="100vh"
      style={{ 
        backgroundImage: `url(${projectsBackground})`, 
        backgroundSize: 'cover',
        padding: '80px 0' // Keep internal padding for section content
      }}
    >
      <Container size="lg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Title order={2} ta="center" mb="xl">Projects</Title>
        </motion.div>
        <Grid gutter="lg">
          {projects.map(project => (
            <Grid.Col span={{ base: 12, sm: 6, md: 4 }} key={project.id}>
              <ProjectCard project={project} />
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Projects;
