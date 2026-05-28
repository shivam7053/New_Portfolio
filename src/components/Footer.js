import React from 'react';
import { Container, Group, Text, Image, Anchor, Box } from '@mantine/core';
import { FaInstagram, FaTwitter,FaGithub,FaLinkedin } from 'react-icons/fa';
import collegeLogo from '../assets/college-logo.png';
import './Footer.css';

function Footer() {
  return (
    <Box component="footer" bg="dark" py="xs" style={{ position: 'fixed', bottom: 0, width: '100%', color: 'white', zIndex: 100 }}>
      <Container size="lg">
        <Group justify="space-between">
          <Box>
            <Image src={collegeLogo} alt="College Logo" h={30} w="auto" />
          </Box>

          <Text size="xs">&copy; 2024 ShivamKoli. All rights reserved.</Text>

          <Group gap="md">
            <Anchor href="https://www.instagram.com/shivamkoli.tech/" target="_blank" c="white"><FaInstagram /></Anchor>
            <Anchor href="https://x.com/DevOpsShivam" target="_blank" c="white"><FaTwitter /></Anchor>
            <Anchor href="https://www.linkedin.com/public-profile/settings" target="_blank" c="white"><FaLinkedin /></Anchor>
            <Anchor href="https://github.com/shivam7053" target="_blank" c="white"><FaGithub /></Anchor>
          </Group>
        </Group>
      </Container>
    </Box>
  );
}

export default Footer;
