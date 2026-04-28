import { useTwinEngine } from '../hooks/useTwinEngine';

const COLORS = { qwen: '#00E5FF', deepsite: '#7B2CBF', firebase: '#00FF87', web3: '#f6851b' };

export default function BuilderCanvas() {
  const { activeLayer, activeFeature, renderLayerView, status, progress } = useTwinEngine();

  return (
    <div className="glass p-md d-flex d-col" style={{flex:1}}>
      <div className="d-flex" style={{justifyContent:'space-between',alignItems:'center',marginBottom:'12px'}}>
        <div className="panel-title">Canvas: <span className="mono" style={{color:COLORS[activeLayer]}}>{activeLayer.toUpperCase()}</span></div>
        <span className="tag tag-active">{status === 'COMPLETE' ? 'READY' : status}</span>
      </div>

      {!activeFeature ? (
        <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',color:'#6B7280',border:'2px dashed var(--border)',borderRadius:'8px'}}>Select a module to preview layer output</div>
      ) : (
        <div className="glass" style={{flex:1,padding:'14px',background:'#0D1117'}}>
          <pre className="mono" style={{color:'#9CA3AF',lineHeight:'1.7',whiteSpace:'pre-wrap'}}>{renderLayerView(activeFeature)}</pre>
        </div>
      )}

      <div className="progress-track">
        <div className="progress-fill" style={{width:`${progress}%`,background:`linear-gradient(90deg, ${COLORS[activeLayer]}, #00E5FF)`}} />
      </div>
    </div>
  );
}