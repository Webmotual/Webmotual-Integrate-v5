import { useState } from 'react';

let state = { activeLayer: 'qwen', progress: 0, logs: [] };
const listeners = new Set();

export const useTwinOrchestrator = () => {
  const [current, setCurrent] = useState(state);

  const notify = () => listeners.forEach(fn => fn({ ...state }));

  const execute = (intent) => {
    const type = intent.toLowerCase();
    state.activeLayer = type.includes('web3') ? 'web3' : type.includes('platform') ? 'deepsite' : 'qwen';
    state.progress = 0;
    notify();
    
    // Simulate pipeline execution
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) { p = 100; clearInterval(interval); }
      state.progress = Math.floor(p);
      notify();
    }, 400);
  };

  return { ...current, execute };
};