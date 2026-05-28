import React from 'react';
import { Paper, Group, ActionIcon, TextInput, Button, Box, Text, ScrollArea } from '@mantine/core';
import { IconX } from '@tabler/icons-react'; // For the close button icon

const Chatbox = ({ showChatbox, onClose }) => {
  const [messages, setMessages] = React.useState([
    { text: 'Hello! Welcome to my portfolio. What\'s your name?', type: 'bot' }
  ]);
  const [userInput, setUserInput] = React.useState('');
  const [userName, setUserName] = React.useState('');

  const handleSend = () => {
    if (userInput.trim() === '') return;

    const newMessages = [...messages];
    let response = '';

    if (userName === '') {
      setUserName(userInput);
      response = `Nice to meet you, ${userInput}! How can I assist you today? You can ask me about my certificates, about me, or my projects.`;
    } else {
      if (userInput.toLowerCase().includes('certificate' || 'certificates')) {
        response = 'You can check my certificates <a href="/certificates" target="_blank" rel="noopener noreferrer">here</a>.';
      } else if (userInput.toLowerCase().includes('about me' || 'about' || 'about you')) {
        response = 'Here\'s a bit about me <a href="/about" target="_blank" rel="noopener noreferrer">here</a>.';
      } else if (userInput.toLowerCase().includes('projects' || "project")) {
        response = 'This is my projects. You can check my projects <a href="/projects" target="_blank" rel="noopener noreferrer">here</a>. Which one would you like to know about?';
      } else {
        response = 'I\'m sorry, I didn\'t quite understand that. Can you ask about my certificates, about me, or my projects?';
      }
    }

    newMessages.push({ text: response, type: 'bot' });
    setMessages(newMessages);
    setUserInput('');
  };

  // Function to render messages, handling HTML links
  const renderMessage = (msg) => {
    // Simple regex to find anchor tags and replace them with Mantine Anchor
    const parts = msg.text.split(/(<a[^>]*>.*?<\/a>)/g);
    return parts.map((part, i) => {
      if (part.startsWith('<a') && part.endsWith('</a>')) {
        const hrefMatch = part.match(/href="([^"]*)"/);
        const targetMatch = part.match(/target="([^"]*)"/);
        const relMatch = part.match(/rel="([^"]*)"/);
        const linkTextMatch = part.match(/>(.*?)<\/a>/);

        const href = hrefMatch ? hrefMatch[1] : '#';
        const target = targetMatch ? targetMatch[1] : '_self';
        const rel = relMatch ? relMatch[1] : undefined;
        const linkText = linkTextMatch ? linkTextMatch[1] : 'link';

        return (
          <Text component="a" href={href} target={target} rel={rel} key={i} variant="link">
            {linkText}
          </Text>
        );
      }
      return <span key={i} dangerouslySetInnerHTML={{ __html: part }} />;
    });
  };

  return (
    <Paper
      shadow="xl"
      radius="md"
      p="md"
      withBorder
      pos="fixed"
      bottom={90}
      right={20}
      w={350}
      h={450}
      bg="gray.0"
      style={{
        display: 'flex',
        flexDirection: 'column',
        zIndex: 1000,
        transform: showChatbox ? 'translateY(0)' : 'translateY(110%)',
        opacity: showChatbox ? 1 : 0,
        transition: 'transform 0.3s ease-out, opacity 0.3s ease-out',
        pointerEvents: showChatbox ? 'all' : 'none',
      }}
    >
      <Group justify="space-between" mb="md" p="xs" bg="blue.6" style={{ borderRadius: '4px 4px 0 0', margin: '-16px -16px 16px -16px' }}>
        <Text fw={700} c="white">Chatbot</Text>
        <ActionIcon onClick={onClose} variant="transparent" c="white" size="lg">
          <IconX size={20} />
        </ActionIcon>
      </Group>

      <ScrollArea style={{ flexGrow: 1, marginBottom: '10px' }}>
        {messages.map((msg, index) => (
          <Box 
            key={index} 
            mb="xs" 
            p="xs" 
            bg={msg.type === 'bot' ? 'gray.2' : 'blue.6'}
            c={msg.type === 'bot' ? 'black' : 'white'}
            ml={msg.type === 'user' ? 'auto' : 0}
            mr={msg.type === 'bot' ? 'auto' : 0}
            style={{
              borderRadius: '15px',
              maxWidth: '80%',
              wordWrap: 'break-word',
            }}
          >
            {renderMessage(msg)}
          </Box>
        ))}
      </ScrollArea>

      <Group style={{ borderTop: '1px solid var(--mantine-color-gray-2)', paddingTop: '10px' }}>
        <TextInput
          placeholder="Type your message..."
          value={userInput}
          onChange={(event) => setUserInput(event.currentTarget.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleSend()}
          style={{ flexGrow: 1 }}
          radius="xl"
        />
        <Button onClick={handleSend} radius="xl">Send</Button>
      </Group>
    </Paper>
  );
};

export default Chatbox;
