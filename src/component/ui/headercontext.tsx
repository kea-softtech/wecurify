// src/context/HeaderContext.tsx

"use client";

import { createContext, useContext, useState } from "react";

export interface HeaderAction {
  label: string;
  onClick?: () => void;
}

interface HeaderState {
  title: string;
  actions: HeaderAction[];
  setHeader: (header: { title: string; actions?: HeaderAction[] }) => void;
}

const HeaderContext = createContext<HeaderState | null>(null);

export function HeaderProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState("Dashboard");
  const [actions, setActions] = useState<HeaderAction[]>([]);

  const setHeader = ({
    title,
    actions = [],
  }: {
    title: string;
    actions?: HeaderAction[];
  }) => {
    setTitle(title);
    setActions(actions);
  };

  return (
    <HeaderContext.Provider
      value={{
        title,
        actions,
        setHeader,
      }}
    >
      {children}
    </HeaderContext.Provider>
  );
}

export function useHeader() {
  const context = useContext(HeaderContext);

  if (!context) {
    throw new Error("useHeader must be used inside HeaderProvider");
  }

  return context;
}
