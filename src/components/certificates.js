import React from 'react';
import { Container, Grid, Card, Title, Text, Image, Box } from '@mantine/core';
import { motion } from 'framer-motion';
import cert1 from '../certifcates/cert1.png';
import cert2 from '../certifcates/cert2.png';
import cert3 from '../certifcates/cert3.png';
import cert4 from '../certifcates/cert4.png';
import './certificates.css'; // Import the CSS file for card styles
import certback from '../assets/certificates-background.jpg'

const certificates = [
  { img: cert1, title: 'Certificate 1', description: 'Certification In Pytorch For AI' },
  { img: cert2, title: 'Certificate 2', description: 'Certification In Fine Tunning Of LLM' },
  { img: cert3, title: 'Certificate 3', description: 'Certification In Python And Flask' },
  { img: cert4, title: 'Certificate 4', description: 'Certification In Web Development And MERN Stack' },

];

function Certificates() {
  return (
    <Box 
      component="section" 
      id="certificates" 
      mih="100vh"
      style={{
        backgroundImage:`url(${certback})`, 
        backgroundSize: 'cover',
        padding: '80px 0' // Keep internal padding for section content
      }}
    >
      <Container size="lg">
        <Title order={2} ta="center" mb="xl" c="white">Certificates</Title>
        <Grid gutter="lg" justify="center">
          {certificates.map((cert, index) => (
            <Grid.Col key={index} span={{ base: 12, md: 6, lg: 4 }}>
              <motion.div
                className="cert-card"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <Card shadow="sm" padding="lg" radius="md" withBorder>
                  <Card.Section>
                    <Image src={cert.img} height={200} alt={cert.title} />
                  </Card.Section>
                  <Box mt="md">
                    <Text fw={700} size="lg">{cert.title}</Text>
                    <Text size="sm" c="dimmed">{cert.description}</Text>
                  </Box>
                </Card>
              </motion.div>
            </Grid.Col>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Certificates;
