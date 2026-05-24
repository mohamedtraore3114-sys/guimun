import { useState } from 'react';
import { PARTS } from '../data/data';

const COUNTRY_CODES = {
  'Afghanistan':'af','Afrique du Sud':'za','Algérie':'dz','Allemagne':'de',
  'Angola':'ao','Arabie Saoudite':'sa','Argentine':'ar','Australie':'au',
  'Autriche':'at','Bahreïn':'bh','Bangladesh':'bd','Belarus':'by',
  'Belgique':'be','Bénin':'bj','Biélorussie':'by','Bolivie':'bo',
  'Bosnie-Herzégovine':'ba','Brésil':'br','Bulgarie':'bg','Burkina Faso':'bf',
  'Burundi':'bi','Cameroun':'cm','Canada':'ca','Chili':'cl','Chine':'cn',
  'Chypre':'cy','Colombie':'co','Congo':'cg','Corée du Nord':'kp',
  'Corée du Sud':'kr',"Côte d'Ivoire":'ci','Croatie':'hr','Cuba':'cu',
  'Danemark':'dk','Égypte':'eg','Émirats arabes unis':'ae','Espagne':'es',
  'États-Unis':'us','Éthiopie':'et','Finlande':'fi','France':'fr',
  'Gabon':'ga','Ghana':'gh','Grèce':'gr','Guinée':'gn','Haïti':'ht',
  'Inde':'in','Indonésie':'id','Iran':'ir','Irak':'iq','Irlande':'ie',
  'Israël':'il','Italie':'it','Japon':'jp','Jordanie':'jo','Kazakhstan':'kz',
  'Kenya':'ke','Koweït':'kw','Liban':'lb','Libéria':'lr','Libye':'ly',
  'Luxembourg':'lu','Madagascar':'mg','Malaisie':'my','Mali':'ml',
  'Maroc':'ma','Mexique':'mx','Mozambique':'mz','Myanmar':'mm',
  'Namibie':'na','Niger':'ne','Nigéria':'ng','Norvège':'no','Oman':'om',
  'Ouganda':'ug','Pakistan':'pk','Palestine':'ps','Pays-Bas':'nl',
  'Pologne':'pl','Portugal':'pt','Qatar':'qa','RDC':'cd',
  'République Centrafricaine':'cf','Royaume-Uni':'gb','Russie':'ru',
  'Rwanda':'rw','Sénégal':'sn','Singapour':'sg','Somalie':'so',
  'Soudan':'sd','Soudan du Sud':'ss','Suède':'se','Suisse':'ch',
  'Syrie':'sy','Tanzanie':'tz','Tchad':'td','Thaïlande':'th','Togo':'tg',
  'Tunisie':'tn','Türkiye':'tr','Ukraine':'ua','Venezuela':'ve',
  'Yémen':'ye','Zimbabwe':'zw',
};

const ORG_FLAGS = {
  'FMI':'/logo-guimun.png',
  'OMC':'/logo-guimun.png',
  'OMS':'/logo-guimun.png',
  'OTAN':'/logo-guimun.png',
  'PAM':'/logo-guimun.png',
  'PNUD':'/logo-guimun.png',
  'Union Africaine':'https://flagcdn.com/w80/au.png',
  'Union Européenne':'https://flagcdn.com/w80/eu.png',
  'Amnesty International':'/logo-guimun.png',
  'CICR':'/logo-guimun.png',
  'CIJ':'/logo-guimun.png',
  'HCDH':'/logo-guimun.png',
  'UNHCR':'/logo-guimun.png',
  'UNICEF':'/logo-guimun.png',
  'Agence Intl. Énergie':'/logo-guimun.png',
};

const STAFF_ROLES = ['Secrétaire Général','Présidente','Chaire','Coordinateur','Coordinatrice','Président','Vice-Président'];

function getAvatar(p, photos) {
  if (photos[p.name]) return { type: 'photo', src: photos[p.name] };
  if (STAFF_ROLES.includes(p.role)) return { type: 'logo', src: '/logo-guimun.png' };
  const code = COUNTRY_CODES[p.country];
  if (code) return { type: 'flag', src: `https://flagcdn.com/w80/${code}.png` };
  if (ORG_FLAGS[p.country]) return { type: 'org', src: ORG_FLAGS[p.country] };
  return { type: 'emoji', src: null };
}

function Participants() {
  const [commFilter, setCommFilter] = useState('ECOFIN');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [photos, setPhotos] = useState({});

  const filtered = PARTS.filter(p => {
    const mq = !query || [p.name, p.country, p.commission, p.role]
      .some(s => s.toLowerCase().includes(query.toLowerCase()));
    const mc = p.commission === commFilter;
    return mq && mc;
  });

  const handlePhoto = (e, name) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotos(prev => ({...prev, [name]: url}));
    if (selected) setSelected(prev => ({...prev}));
  };

  const avatar = selected ? getAvatar(selected, photos) : null;

  const tabs = [
    {id:'Organisation', label:'🎯 Présidium', color:'#D4A843'},
    {id:'ECOFIN', label:'💰 ECOFIN', color:'#D4A843'},
    {id:'SOCHUM', label:'🕊️ SOCHUM', color:'#10B981'},
  ];

  return (
    <section id="participants">
      <div className="sec-inner">
        <div className="sec-head reveal">
          <div className="sec-tag">👥 Participants</div>
          <h2 className="sec-title">Les Délégués</h2>
          <p className="sec-desc">213 délégués sélectionnés — ECOFIN & SOCHUM</p>
          <div className="gold-line"></div>
        </div>

        {/* STATS */}
        <div style={{display:'flex',gap:'12px',justifyContent:'center',marginBottom:'28px',flexWrap:'wrap'}}>
          {[
            {label:'Total',val:'213',color:'var(--white)'},
            {label:'ECOFIN',val:'73',color:'#D4A843'},
            {label:'SOCHUM',val:'103',color:'#10B981'},
            {label:'États',val:'100',color:'var(--blue-light)'},
          ].map((s,i) => (
            <div key={i} style={{padding:'10px 20px',borderRadius:'10px',background:'var(--bg3)',border:'1px solid var(--border)',textAlign:'center',minWidth:'80px'}}>
              <div style={{fontSize:'1.3rem',fontWeight:'900',color:s.color,fontFamily:'Playfair Display,serif'}}>{s.val}</div>
              <div style={{fontSize:'.65rem',color:'var(--muted)',textTransform:'uppercase',letterSpacing:'.06em',marginTop:'2px'}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ONGLETS COMMISSIONS */}
        <div style={{display:'flex',gap:'10px',justifyContent:'center',marginBottom:'24px',flexWrap:'wrap'}}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setCommFilter(t.id)}
              style={{
                padding:'10px 24px',borderRadius:'10px',fontWeight:'700',
                fontSize:'.85rem',cursor:'pointer',fontFamily:'inherit',
                border:`1px solid ${commFilter===t.id ? t.color : 'var(--border)'}`,
                background: commFilter===t.id ? `rgba(${t.color==='#D4A843'?'212,168,67':'16,185,129'},.12)` : 'var(--bg3)',
                color: commFilter===t.id ? t.color : 'var(--muted)',
                transition:'.25s',
              }}
            >
              {t.label}
              <span style={{marginLeft:'8px',fontSize:'.75rem',opacity:.7}}>
                ({PARTS.filter(p=>p.commission===t.id).length})
              </span>
            </button>
          ))}
        </div>

        {/* RECHERCHE */}
        <div className="search-row" style={{maxWidth:'500px',margin:'0 auto 16px'}}>
          <div className="search-wrap">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              className="search-input"
              type="text"
              placeholder="Rechercher un nom, pays..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        </div>

        <p className="part-count">{filtered.length} participant{filtered.length>1?'s':''} — {commFilter}</p>

        {/* GRILLE */}
        <div className="part-grid">
          {filtered.map((p, i) => {
            const av = getAvatar(p, photos);
            return (
              <div className="part-card" key={i} onClick={() => setSelected(p)}>
                <div className="part-flag-img" style={{
                  width:'64px',height:'64px',borderRadius:'50%',
                  margin:'0 auto 10px',overflow:'hidden',
                  border:'2px solid var(--border)',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  background:'var(--bg2)',
                }}>
                  {av.src ? (
                    <img
                      src={av.src}
                      alt={p.name}
                      style={{
                        width:'100%',
                        height:'100%',
                        objectFit: av.type==='flag' ? 'cover' : 'contain',
                        padding: av.type==='logo' ? '4px' : '0',
                      }}
                    />
                  ) : (
                    <span style={{fontSize:'1.6rem'}}>🌍</span>
                  )}
                </div>
                <div className="part-name">{p.name}</div>
                <div style={{fontSize:'.72rem',color:'var(--muted)',marginTop:'2px'}}>{p.country}</div>
                <div className="part-role-tag" style={{
                  background: p.commission==='ECOFIN' ? 'rgba(212,168,67,.1)' : p.commission==='SOCHUM' ? 'rgba(16,185,129,.1)' : 'rgba(99,102,241,.1)',
                  color: p.commission==='ECOFIN' ? '#D4A843' : p.commission==='SOCHUM' ? '#10B981' : '#6366F1',
                  border: `1px solid ${p.commission==='ECOFIN' ? 'rgba(212,168,67,.2)' : p.commission==='SOCHUM' ? 'rgba(16,185,129,.2)' : 'rgba(99,102,241,.2)'}`,
                }}>{p.role}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            {/* AVATAR */}
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',marginBottom:'16px'}}>
              <div style={{
                width:'100px',height:'100px',borderRadius:'50%',
                border:'3px solid var(--border-blue)',overflow:'hidden',
                display:'flex',alignItems:'center',justifyContent:'center',
                background:'var(--bg2)',marginBottom:'10px',
              }}>
                {avatar && avatar.src ? (
                  <img src={avatar.src} alt={selected.name} style={{
                    width:'100%',height:'100%',
                    objectFit: avatar.type==='flag' ? 'cover' : 'contain',
                    padding: avatar.type==='logo' ? '6px' : '0',
                  }}/>
                ) : (
                  <span style={{fontSize:'2.5rem'}}>👤</span>
                )}
              </div>
              {/* DRAPEAU EN BAS */}
              {COUNTRY_CODES[selected.country] && (
                <img
                  src={`https://flagcdn.com/w80/${COUNTRY_CODES[selected.country]}.png`}
                  alt={selected.country}
                  style={{width:'56px',height:'36px',objectFit:'cover',borderRadius:'5px',border:'1px solid var(--border)'}}
                />
              )}
            </div>

            <div className="modal-name">{selected.name}</div>
            <div style={{color:'var(--blue-light)',fontWeight:'600',fontSize:'.85rem',textAlign:'center',marginBottom:'16px'}}>
              {selected.country}
            </div>

            <div className="modal-info">
              <div className="modal-info-row">
                <span className="modal-info-label">Commission</span>
                <span className="modal-info-value">{selected.commission}</span>
              </div>
              <div className="modal-info-row">
                <span className="modal-info-label">Rôle</span>
                <span className="modal-info-value">{selected.role}</span>
              </div>
            </div>

            <label className="modal-upload">
              <input type="file" accept="image/*" style={{display:'none'}} onChange={e => handlePhoto(e, selected.name)}/>
              📷 {photos[selected.name] ? 'Changer la photo du délégué' : 'Ajouter la photo du délégué'}
            </label>

            <div style={{marginTop:'10px',fontSize:'.72rem',color:'var(--muted)',textAlign:'center',lineHeight:'1.5'}}>
              💡 Cliquez pour ajouter la photo personnelle du délégué
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Participants;