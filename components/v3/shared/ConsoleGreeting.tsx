"use client";

import { useEffect } from "react";

// A hello for whoever opens DevTools (Law's "Room... Shambles").
const ConsoleGreeting = () => {
  useEffect(() => {
    console.log(
      "%cROOM.%c\nPoking around the source? Shambles. Say hi: hubertgrzesiak.dev@gmail.com · github.com/hubert-grzesiak",
      "font: 600 28px Georgia, serif; color: #ff5c86; letter-spacing: 0.15em",
      "font: 13px ui-sans-serif, system-ui; color: #9aa4b2",
    );
  }, []);

  return null;
};

export default ConsoleGreeting;
