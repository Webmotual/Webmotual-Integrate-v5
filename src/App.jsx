import { useState } from 'react';

const BLUEPRINTS = {
  default: ['nav', 'hero', 'services', 'contact', 'seo', 'booking'],
  platform: ['auth', 'feed', 'profile', 'messaging', 'storage'],
  ecommerce: ['catalog', 'cart', 'checkout', 'payments', 'analytics'],
  web3: ['wallet', 'mint', 'governance', 'nft_gallery', 'smart_contracts']
};

const KEYWORDS = {
  platform: ['platform', 'social', 'app', 'network', 'creator'],
  ecommerce: ['shop', 'store', 'ecom', 'product', 'marketplace'],
  web3: ['web3', 'crypto', 'token', 'dao', 'nft', 'defi'],
  default: ['company', 'business', 'service', 'agency', 'mopping', 'website']
};

const ICONS = { nav:'🧭', hero:'🎨', services:'📦', contact:'📝', seo:'🔍', booking:'📅', auth:'🔐', feed:'📱', profile:'👤', messaging:'💬', catalog:'🛍️', cart:'🛒', checkout:'💳', payments:'💰', analytics:'📊', wallet:'🪙', mint:'🖼️', governance:'🗳️', nft_gallery:'🏛️', smart_contracts:'📜' };

const LAYER_CONFIGS = {
  qwen: f => `🔹 STRUCTURE\nSchema: { id: '${f}_id', type: 'module' }\nRoute: /${f}\nDependencies: core-router`,
  deepsite: f => `🎨 UI LAYOUT\nGrid: 12-column\nComponents: <${f.charAt(0).toUpperCase()+f.slice(1)}Card />\nTheme: glass-dark`,
  firebase: f => `🗄️ DATA LAYER\nCollection: '${f}s'\nAuth: role_${f}_write\nIndexes: [status, created_at]`,
  web3: f => `⛓️ CHAIN LAYER\nContract: ${f.charAt(0).toUpperCase()+f.slice(1)}.sol\nABI: v5-erc\nGas: ~45k units`
};

export default function App() {
  const [intent, setIntent] = useState('');
  const [activeLayer, setActiveLayer] = useState('qwen');
  const [features, setFeatures] = useState([]);
  const [activeFeature, setActiveFeature] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('IDLE');
  const [logs, setLogs] = useState(['> Twin Engine v5 initialized', '> Ready for intent']);

  const execute = () => {
    if (!intent.trim() || status === 'EXECUTING') return;
    setStatus('EXECUTING');
    setProgress(0);
    setActiveFeature(null);
    setLogs(p => [...p, `> Parsing: "${intent}"`]);

    const text = intent.toLowerCase();
    let type = 'default';
    for (const [k, v] of Object.entries(KEYWORDS)) { if (v.some(w => text.includes(w))) { type = k; break; } }
    
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 18 + 5;
      if (p >= 100) {
        p = 100; clearInterval(iv); setStatus('COMPLETE'); setFeatures(BLUEPRINTS[type]);
        setLogs(l => [...l, `> Blueprint: ${type}`, `> Loaded ${BLUEPRINTS[type].length} modules`]);
      }
      setProgress(Math.floor(p));
    }, 200);
  };

  const layerColors = { qwen: '#00E5FF', deepsite: '#7B2CBF', firebase: '#00FF87', web3: '#f6851b' };

  return (
    <>
      <style>{`
        :root{--bg:#0B0F14;--panel:rgba(22,28,38,0.72);--border:rgba(255,255,255,0.08);--text:#E5E7EB;--dim:#9CA3AF;--r:12px}
        *{box-sizing:border-box;margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif}
        body{background:var(--bg);color:var(--text);height:100vh;overflow:hidden}
        .app{display:flex;flex-direction:column;height:100vh;padding:12px;gap:10px}
        .glass{background:var(--panel);border:1px solid var(--border);border-radius:var(--r);backdrop-filter:blur(12px);box-shadow:0 8px 30px rgba(0,0,0,0.4)}
        .grid{display:grid;grid-template-columns:280px 1fr 300px;gap:10px;flex:1;overflow:hidden}
        .col{display:flex;flex-direction:column;gap:10px;height:100%;overflow:hidden}
        .btn{width:100%;padding:10px;background:var(--cyan);color:#000;border:none;border-radius:8px;cursor:pointer;font-weight:600;font-size:0.85rem;transition:0.2s}
        .btn:disabled{background:#333;color:#666;cursor:not-allowed}
        .inp{width:100%;padding:10px;background:#111820;border:1px solid var(--border);border-radius:8px;color:var(--text);outline:none}
        .tag{padding:3px 8px;background:rgba(0,229,255,0.15);color:var(--cyan);border-radius:4px;font-size:0.7rem;font-weight:600}
        .mod{padding:10px;background:#111820;border:1px solid var(--border);border-radius:8px;cursor:pointer;transition:0.15s}
        .mod:hover{border-color:rgba(255,255,255,0.2)} .mod.sel{border-color:var(--cyan);background:rgba(0,229,255,0.05)}
        .log{flex:1;background:#0D1117;border-radius:8px;padding:10px;font-family:monospace;font-size:0.75rem;color:var(--dim);overflow-y:auto;line-height:1.5;white-space:pre-wrap}
        .prog{height:4px;background:rgba(255,255,255,0.1);border-radius:2px;overflow:hidden;margin-top:8px}
        .fill{height:100%;transition:width 0.3s}
        .layer{padding:8px;border-radius:6px;cursor:pointer;border:1px solid var(--border);background:transparent;color:var(--dim);font-size:0.8rem;text-transform:capitalize;text-align:left;transition:0.15s}
        .layer.act{background:rgba(0,229,255,0.1);border-color:var(--cyan);color:var(--cyan)}
        .panel-title{font-size:0.85rem;color:var(--dim);margin-bottom:8px;font-weight:500}
        .pre{background:#0D1117;padding:12px;border-radius:8px;font-family:monospace;font-size:0.8rem;color:var(--dim);white-space:pre-wrap;flex:1;line-height:1.6}
      `}</style>

      <div className="app">
        <header className="glass" style={{padding:'10px 14px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h2 style={{fontSize:'1.05rem',fontWeight:600}}>Webmotual Integrate <span style={{color:'var(--dim)',fontSize:'0.8rem'}}>v5</span></h2>
          <div className="tag">{status === 'COMPLETE' ? 'READY' : status}</div>
        </header>

        <div className="grid">
          {/* LEFT COLUMN */}
          <div className="col">
            <div className="glass" style={{padding:'12px'}}>
              <div className="panel-title">Intent Router</div>
              <input className="inp" value={intent} onChange={e => setIntent(e.target.value)} placeholder="Describe system..." />
              <button className="btn" style={{marginTop:'8px'}} disabled={status==='EXECUTING'||!intent.trim()} onClick={execute}>
                {status==='EXECUTING'?'⏳ Executing...':'▶ Execute Pipeline'}
              </button>
              <div style={{marginTop:'10px',display:'flex',flexDirection:'column',gap:'6px'}}>
                {['qwen','deepsite','firebase','web3'].map(l=>(
                  <button key={l} className={`layer ${activeLayer===l?'act':''}`} style={{borderColor:activeLayer===l?layerColors[l]:undefined,color:activeLayer===l?layerColors[l]:undefined}} onClick={()=>setActiveLayer(l)}>
                    {l} Layer
                  </button>
                ))}
              </div>
            </div>

            <div className="glass" style={{padding:'12px',flex:1,overflow:'auto'}}>
              <div className="panel-title" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span>Feature Library</span>
                {features.length>0 && <span className="tag">{features.length} Loaded</span>}
              </div>
              {!features.length ? <div style={{color:'var(--dim)',fontSize:'0.8rem',marginTop:'20px',textAlign:'center'}}>Awaiting blueprint...</div> : (
                <div style={{display:'flex',flexDirection:'column',gap:'6px'}}>
                  {features.map(f=>(
                    <div key={f} className={`mod ${activeFeature===f?'sel':''}`} onClick={()=>setActiveFeature(activeFeature===f?null:f)}>
                      <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                        <span>{ICONS[f]||'🔷'}</span>
                        <span style={{fontSize:'0.85rem'}}>{f.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}</span>
                      </div>
                      {activeFeature===f && <div style={{marginTop:'6px',fontSize:'0.75rem',color:'var(--dim)',borderTop:'1px solid var(--border)',paddingTop:'4px'}}>Click canvas to inspect</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CENTER CANVAS */}
          <div className="glass" style={{padding:'14px',display:'flex',flexDirection:'column'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
              <span className="panel-title" style={{margin:0}}>Canvas: <span className="tag" style={{background:`${layerColors[activeLayer]}20`,color:layerColors[activeLayer],border:'none'}}>{activeLayer.toUpperCase()}</span></span>
              <span className="tag" style={{background:'#00FF87',color:'#000'}}>{progress}%</span>
            </div>
            {!activeFeature ? (
              <div className="pre" style={{display:'flex',alignItems:'center',justifyContent:'center',border:'2px dashed var(--border)'}}>Select a module to preview layer output</div>
            ) : (
              <div className="pre">{LAYER_CONFIGS[activeLayer](activeFeature)}</div>
            )}
            <div className="prog"><div className="fill" style={{width:`${progress}%`,background:`linear-gradient(90deg, ${layerColors[activeLayer]}, #00E5FF)`}} /></div>
          </div>

          {/* RIGHT MONITOR */}
          <div className="col">
            <div className="glass" style={{padding:'12px',flex:1}}>
              <div className="panel-title">System Monitor</div>
              <div style={{fontSize:'0.85rem',lineHeight:1.8,marginBottom:'8px'}}>
                <div>Status: <span style={{color:status==='COMPLETE'?'#00FF87':'#f6851b'}}>{status}</span></div>
                <div>Layer: <span style={{color:layerColors[activeLayer]}}>{activeLayer}</span></div>
              </div>
              <div className="log">
                {logs.join('\n')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}