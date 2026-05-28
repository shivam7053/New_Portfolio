import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Group, Anchor, Box } from '@mantine/core';
import { FaInstagram, FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

function NavigationBar() {
  return (
    <Box component="nav" py="sm" bg="dark" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <Container size="lg">
        <Group justify="space-between">
          <Anchor component={Link} to="/" c="white" fw={700} size="lg" underline="never">
            ShivamKoli
          </Anchor>

          <Group gap="xl">
            <Group gap="md">
              <Anchor component={Link} to="/" c="white" size="sm">Home</Anchor>
              <Anchor component={Link} to="/about" c="white" size="sm">About Me</Anchor>
              <Anchor component={Link} to="/projects" c="white" size="sm">Projects</Anchor>
              <Anchor component={Link} to="/certificates" c="white" size="sm">Certificates</Anchor>
            </Group>

            <Group gap="sm">
              <Anchor href="https://www.instagram.com/shivamkoli.tech/" target="_blank" c="white">
                <FaInstagram size={18} />
              </Anchor>
              <Anchor href="https://x.com/DevOpsShivam" target="_blank" c="white">
                <FaTwitter size={18} />
              </Anchor>
              <Anchor href="https://www.linkedin.com/public-profile/settings" target="_blank" c="white">
                <FaLinkedin size={18} />
              </Anchor>
              <Anchor href="https://github.com/shivam7053" target="_blank" c="white">
                <FaGithub size={18} />
              </Anchor>
            </Group>
          </Group>

          <Box c="white" visibleFrom="md" size="sm">
            || Jai Mata Di ||
          </Box>
        </Group>
      </Container>
    </Box>
  );
}

export default NavigationBar;
