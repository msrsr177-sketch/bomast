
// Fix: Added React import to resolve 'Cannot find namespace React' error on line 13
import React from 'react';

export type SkyMode = 'dawn' | 'noon' | 'sunset' | 'midnight';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface WidgetProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}