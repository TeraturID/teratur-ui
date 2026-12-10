import React from "react";
import DashboardLayout from "../../layouts/dashboard/default";
import { ChatAI } from "../../components/shared/chat-ai";

const ChatAIPage: React.FC = () => {
  return (
    <DashboardLayout showPromo={false}>
      <ChatAI />
    </DashboardLayout>
  );
};

export default ChatAIPage;
