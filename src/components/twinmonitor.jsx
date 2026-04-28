import { useTwinEngine } from '../hooks/useTwinEngine';

const COLORS = { qwen: '#00E5FF', deepsite: '#7B2CBF', firebase: '#00FF87', web3: '#f6851b' };

export default function TwinMonitor() {
  const { logs, status, progress, activeLayer } = useTwinEngine();

  return (
    <div className="glass p-md d-flex d-col gap-md">
      <div className="panel-title">System Monitor</div>
      <div style={{display:'flex',flexDirection:'column',gap:'4px',fontSize:'0.85rem'}}>
        <div>Status: <span className="mono" style={{color: status === 'COMPLETE' ? '#00FF87' : '#f6851b'}}>{status}</span></div>
        <div>Layer: <span className="mono" style={{color:COLORS[activeLayer]}}>{activeLayer}</span></div>
        <div>Progress: <span className="mono">{progress}%</span></div>
      </div>
      <div className="log-box">
        {logs.length ? logs.join('\n') : '> Initializing...'}
      </div>
    </div>
  );
}