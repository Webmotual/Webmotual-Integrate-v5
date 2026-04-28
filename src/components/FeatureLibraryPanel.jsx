import { useTwinEngine } from '../hooks/useTwinEngine';

const ICONS = { nav:'🧭', hero:'🎨', services:'📦', contact:'📝', seo:'🔍', booking:'📅', auth:'🔐', feed:'📱', profile:'👤', messaging:'💬', catalog:'🛍️', cart:'🛒', checkout:'💳', payments:'💰', analytics:'📊', wallet:'🪙', mint:'🖼️', governance:'🗳️', nft_gallery:'🏛️', smart_contracts:'📜' };

export default function FeatureLibraryPanel() {
  const { features, activeFeature, setActiveFeature } = useTwinEngine();

  if (!features.length) return <div className="glass p-md" style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',color:'#6B7280'}}>Awaiting blueprint...</div>;

  return (
    <div className="glass p-md d-flex d-col gap-md" style={{flex:1,overflowY:'auto'}}>
      <div className="panel-title d-flex" style={{justifyContent:'space-between',alignItems:'center'}}>
        <span>Feature Library</span>
        <span className="tag tag-active">{features.length} Loaded</span>
      </div>
      <div className="d-flex d-col gap-sm">
        {features.map(f => (
          <div key={f} className={`module-card ${activeFeature === f ? 'active' : ''}`} onClick={() => setActiveFeature(activeFeature === f ? null : f)}>
            <div className="d-flex" style={{alignItems:'center',gap:'8px'}}>
              <span>{ICONS[f] || '🔷'}</span>
              <span style={{fontSize:'0.9rem'}}>{f.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}</span>
            </div>
            {activeFeature === f && <div className="text-xs text-dim" style={{marginTop:'6px',paddingTop:'6px',borderTop:'1px solid var(--border)'}}>Module ready for canvas injection</div>}
          </div>
        ))}
      </div>
    </div>
  );
}