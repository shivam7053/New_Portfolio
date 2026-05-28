import React from 'react';
import { Card, Image, Text, Button, Group } from '@mantine/core';
import { motion } from 'framer-motion';

function ProjectCard({ project }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
    >
      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Card.Section>
          <Image
            src={project.imageUrl}
            height={160}
            alt={project.name}
          />
        </Card.Section>

        <Group justify="space-between" mt="md" mb="xs">
          <Text fw={500}>{project.name}</Text>
        </Group>

        <Text size="sm" c="dimmed" mb="md">
          {project.description}
        </Text>

        <Button component="a" href={project.link} target="_blank" rel="noopener noreferrer" variant="light" color="blue" fullWidth radius="md">
          View Project
        </Button>
      </Card>
    </motion.div>
  );
}

export default ProjectCard;
