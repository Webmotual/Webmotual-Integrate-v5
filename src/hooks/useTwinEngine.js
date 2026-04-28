import { useState, useCallback } from 'react';

const BLUEPRINT_MAP = {
  platform: ['auth', 'feed', 'profile', 'messaging', 'storage'],
  ecommerce: ['catalog', 'cart', 'checkout', 'payments', 'analytics'],
  web3: ['wallet', 'mint', 'governance', 'nft_gallery', 'smart_contracts'],
  default: ['nav', 'hero', 'services', 'contact', 'seo', 'booking']
};

const INTENT_KEYWORDS = {
  platform: ['platform', 'social', 'app', 'network', 'creator'],
  ecommerce: ['shop', 'store', 'ecom', 'product', 'marketplace'],
  web3: ['web3', 'crypto', 'token', 'dao', 'nft', 'defi'],
  default: ['company', 'business', 'service', 'agency', 'mopping', 'website']
};

export const useTwinEngine = () => {
  const [intent, setIntent] = useState('');
  const [activeLayer, setActiveLayer] = useState('qwen');
  const [blueprint, setBlueprint] = useState(null);
  const [features, setFeatures] = useState([]);
  const [activeFeature, setActiveFeature] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('IDLE');
  const [logs, setLogs] = useState(['> Twin Engine v5 initialized', '> Ready for intent']);

  const parseIntent = useCallback((input) => {
    const text = input.toLowerCase().trim();
    let type = 'default';
    for (const [key, keywords] of Object.entries(INTENT_KEYWORDS)) {
      if (keywords.some(k => text.includes(k))) { type = key; break; }
    }
    return type;
  }, []);

  const execute = useCallback(() => {
    if (!intent.trim() || status === 'EXECUTING') return;
    setStatus('EXECUTING');
    setProgress(0);
    setActiveFeature(null);
    setBlueprint(null);
    setFeatures([]);
    setLogs(prev => [...prev, `> Parsing intent: "${intent}"`]);

    const type = parseIntent(intent);
    setLogs(prev => [...prev, `> Blueprint matched: ${type}`, `> Routing to ${type.toUpperCase()} layer`]);

    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setBlueprint(type);
        setFeatures(BLUEPRINT_MAP[type]);
        setStatus('COMPLETE');
        setLogs(prev => [...prev, `> Pipeline executed: ${BLUEPRINT_MAP[type].length} modules loaded`]);
      }
      setProgress(Math.floor(p));
    }, 250);
  }, [intent, status, parseIntent]);

  const renderLayerView = (feature) => {
    const views = {
      qwen: `🔹 STRUCTURE\nSchema: { id: '${feature}_id', type: 'module', status: 'active' }\nRoute: /${feature}\nDependencies: core-router`,
      deepsite: `🎨 UI LAYOUT\nGrid: 12-column\nComponents: <${feature.charAt(0).toUpperCase()+feature.slice(1)}Block />\nTheme: glass-dark`,
      firebase: `🗄️ DATA LAYER\nCollection: '${feature}s'\nAuth: role_${feature}_write\nIndexes: [status, created_at]`,
      web3: `⛓️ CHAIN LAYER\nContract: ${feature.charAt(0).toUpperCase()+feature.slice(1)}.sol\nABI: v5-erc721\nGas: ~45k units`
    };
    return views[activeLayer] || views.qwen;
  };

  return {
    intent, setIntent,
    activeLayer, setActiveLayer,
    blueprint, features, activeFeature, setActiveFeature,
    progress, status, logs,
    execute,
    renderLayerView
  };
};