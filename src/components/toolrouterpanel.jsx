import { useTwinEngine } from '../hooks/useTwinEngine';

const LAYERS = ['qwen', 'deepsite', 'firebase', 'web3'];
const COLORS = { qwen: '#00E5FF', deepsite: '#7B2CBF', firebase: '#00FF87', web3: '#f6851b' };

export default function ToolRouterPanel() {
  const { intent, setIntent, activeLayer, setActiveLayer, status, execute } = useTwinEngine();

  return (
    <div className="glass p-md d-flex d-col gap-md">
      <div className="panel-title">Intent Router</div>
      <input className="input" value={intent} onChange={e => setIntent(e.target.value)} placeholder="Describe system (e.g. mopping company)" />
      <button className="btn btn-cyan" disabled={status === 'EXECUTING' || !intent.trim()} onClick={execute}>
        {status === 'EXECUTING' ? '⏳ Routing...' : '▶ Execute Pipeline'}
      </button>
      <div className="d-flex d-col gap-sm">
        {LAYERS.map(l => (
          <button key={l} className={`layer-btn ${activeLayer === l ? 'active' : ''}`} style={{ borderColor: activeLayer === l ? COLORS[l] : undefined }} onClick={() => setActiveLayer(l)}>
            {l} Layer
          </button>
        ))}
      </div>
    </div>
  );
}