// src/ChatIcon.js
import React from 'react';
import { ActionIcon, Image } from '@mantine/core';
import chaticon from "./chaticon.png"

const ChatIcon = ({ onClick }) => {
  return (
    <ActionIcon
      onClick={onClick}
      size={60}
      radius="xl"
      variant="filled"
      color="blue"
      shadow="md"
      pos="fixed"
      bottom={20}
      right={20}
      style={{ zIndex: 1000 }}
    >
      <Image src={chaticon} alt="Chat Icon" width={40} height={40} />
    </ActionIcon>
  );
};

export default ChatIcon;
