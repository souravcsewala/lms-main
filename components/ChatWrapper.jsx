"use client";

import { useEffect, useState } from "react";
import TawkToWidget from "@/component/TawkToWidget";
import CustomChatButton from "@/component/CustomChatButton";

export default function ChatWrapper() {
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChat(true);
    }, 7000); // 10 seconds

    return () => clearTimeout(timer);
  }, []);

  if (!showChat) return null;

  return (
    <>
      <TawkToWidget />
      <CustomChatButton />
    </>
  );
}
