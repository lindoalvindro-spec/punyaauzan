import React, { useState, useRef, useEffect } from 'react';
import { Heart, ArrowRight, Sparkles, Quote } from 'lucide-react';
import gsap from 'gsap';

// ─── 💌 Tab 1: Surat Content ───
function LetterTab() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.96, y: 15 },
      { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.2)' }
    );
    tl.fromTo(itemsRef.current.filter(Boolean),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, stagger: 0.08, duration: 0.45, ease: 'power2.out' },
      "-=0.2"
    );
  }, []);

  return (
    <div ref={containerRef} style={{
      background: 'linear-gradient(170deg, #ffffff 0%, #fdfbf7 50%, #f4ebe1 100%)',
      padding: '24px 20px', borderRadius: 24,
      border: '1.5px solid rgba(139,90,43,0.35)', lineHeight: 1.85,
      fontFamily: 'var(--font-body)', fontSize: '0.88rem', color: 'var(--berry)',
      maxHeight: '52vh', overflowY: 'auto',
      boxShadow: '0 12px 36px rgba(43,24,16,0.1), inset 0 0 25px rgba(255,255,255,0.9)',
      position: 'relative',
    }}>
      {/* Tilted Polaroid Photo (acel 17.jpeg) */}
      <div ref={(el) => itemsRef.current.push(el)} style={{
        float: 'right', width: 98, height: 98, marginLeft: 14, marginBottom: 10,
        borderRadius: 18, overflow: 'hidden', border: '4px solid #ffffff',
        boxShadow: '0 10px 28px rgba(43,24,16,0.2)',
        transform: 'rotate(4deg)', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)',
          width: 36, height: 12, background: 'rgba(184,134,11,0.4)',
          borderRadius: 2, backdropFilter: 'blur(4px)', zIndex: 10
        }} />
        <img src="/acel 17.jpeg" alt="Achel" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => { e.target.src = '/acel 17.jpeg'; }} />
      </div>

      {/* Opening Badge Header */}
      <div ref={(el) => itemsRef.current.push(el)} style={{ marginBottom: 10 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '4px 14px', borderRadius: 20,
          background: 'linear-gradient(135deg, rgba(139,90,43,0.15), rgba(184,134,11,0.25))',
          border: '1px solid rgba(184,134,11,0.3)', marginBottom: 8
        }}>
          <Sparkles size={13} color="#8b5a2b" />
          <span style={{ fontFamily: 'var(--font-cute)', fontSize: '0.8rem', fontWeight: 700, color: '#4a2c1d', letterSpacing: '0.5px' }}>
            HAPPY BIRTHDAY ACHEL 🤎✨
          </span>
        </div>

        <h3 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.65rem', color: '#4a2c1d',
          lineHeight: 1.2, margin: '4px 0 10px 0'
        }}>
          Dearest Achel,
        </h3>
      </div>

      {/* Main Letter Text */}
      <p ref={(el) => itemsRef.current.push(el)} style={{ marginBottom: 14, fontWeight: 500, letterSpacing: '0.2px', color: '#2b1810' }}>
        ciee cieee adaa yangg bdayyy niichhh sksnsnsnsnsnsjjsj,haappy birthday maaii beiibiiikuu tersayangg ,wahhh first time ngerayaain level up bebiii xixixiiixiiii sebagaii pacal achell xixixiii,sehatt selaluu yaaa sayangkuu cintakuu makasii yaa sayangg udaa ngebikin hari cacaa berwarnaa bahagiaaa senangg happyyy xixixixixiiii i likeee thattt cacaa beruntung bangett bisaa menjadi bagian perjalanan achell saat inii thatss makee im always happyyyy,semogaa dengann bertambahh naaa umurr achell membuat achell semakin baik,makin sayang amaa cacaa,makin cintaa xixixixii semogaa kitaa memilikii ribuan cara untuk saling cintaa yaa sayangkuu,i lovee uuu moreee n moreee n moreeee n moreee rachell azzahara salfetri🤍
      </p>

      {/* Quote Highlight Box */}
      <div ref={(el) => itemsRef.current.push(el)} style={{
        margin: '18px 0',
        padding: '16px 18px',
        borderRadius: 20,
        background: 'linear-gradient(135deg, rgba(253, 251, 247, 0.95) 0%, rgba(244, 235, 225, 0.95) 100%)',
        border: '1.5px solid rgba(184, 134, 11, 0.4)',
        boxShadow: '0 8px 24px rgba(139,90,43,0.1), inset 0 0 15px rgba(255,255,255,0.8)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Quote size={22} color="#8b5a2b" style={{ transform: 'rotate(180deg)', flexShrink: 0, marginTop: 2, opacity: 0.85 }} />
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.86rem',
            fontStyle: 'italic',
            color: '#4a2c1d',
            lineHeight: 1.75,
            fontWeight: 600,
          }}>
            "semogaa kitaa memilikii ribuan cara untuk saling cintaa yaa sayangkuu, i lovee uuu moreee n moreee n moreeee n moreee rachell azzahara salfetri🤍"
          </p>
        </div>
      </div>

      {/* Handwritten Sign-Off Card */}
      <div ref={(el) => itemsRef.current.push(el)} style={{
        marginTop: 22, padding: '16px 18px',
        background: 'linear-gradient(135deg, #ffffff 0%, #fdfbf7 50%, #eeded1 100%)',
        borderRadius: 20, border: '1.5px solid rgba(139,90,43,0.35)',
        textAlign: 'center', boxShadow: '0 6px 20px rgba(43,24,16,0.08)',
        clear: 'both',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: '#4a2c1d',
          lineHeight: 1.35, margin: 0, fontWeight: 700
        }}>
          Happy Birthday Rachell Azzahara Salfetri 🤍✨
        </p>
      </div>
    </div>
  );
}

// ─── ✨ Tab 2: Impian & Harapan Content ───
function ImpianTab() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.2)' }
    );
    tl.fromTo(itemsRef.current.filter(Boolean),
      { opacity: 0, y: 25, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.1, duration: 0.45, ease: 'back.out(1.4)' },
      "-=0.25"
    );
  }, []);

  const dreams = [
    { icon: '✨', title: 'Impian 01', text: 'semogaa citaa citaa achell terwujudd yaa sayangkuu aaminn' },
    { icon: '🌟', title: 'Impian 02', text: 'semogaa harii harii achell dikelikingii pipell pipell baaikk aaminnn' },
    { icon: '💪🏻', title: 'Impian 03', text: 'semogaaa achell diberikan kesehatan kekuatannn aaaminnn' },
    { icon: '💖', title: 'Impian 04', text: 'semogaa achell selalu mencintaii cacaa aaminnn sjjsjsjsnsjsjsjjsjs' },
    { icon: '🌱', title: 'Impian 05', text: 'semogaa achell menjadii pribadii yang makinn baikk aaaminnn' },
    { icon: '🎓', title: 'Impian 06', text: 'terwujudd nyaa mamaapapaenjinerr aaaminnn' },
    { icon: '🥰', title: 'Impian 07', text: 'acheell bahagiaa selaluu aaaminnn' },
    { icon: '🤍', title: 'Impian 08', text: 'involve me in every episode of your story, beiibiii i loveee uuu soo muchh sayaangggg🤍🤍' },
  ];

  return (
    <div ref={containerRef} style={{
      background: 'linear-gradient(150deg, #ffffff 0%, #fdfbf7 50%, #eeded1 100%)',
      borderRadius: 22, border: '1.5px solid rgba(139,90,43,0.3)',
      padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: 12,
      maxHeight: '52vh', overflowY: 'auto',
      boxShadow: '0 10px 32px rgba(43,24,16,0.08), inset 0 0 20px rgba(255,255,255,0.7)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 4 }}>
        <Sparkles size={20} color="#8b5a2b" style={{ marginBottom: 4 }} />
        <h4 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: '#4a2c1d',
          lineHeight: 1.2
        }}>Harapan & Impian 🤎</h4>
      </div>

      {dreams.map((item, i) => (
        <div
          key={i}
          ref={(el) => (itemsRef.current[i] = el)}
          style={{
            background: '#ffffff',
            borderRadius: 16,
            padding: '12px 14px',
            border: '1.5px solid rgba(184,134,11,0.25)',
            boxShadow: '0 4px 14px rgba(43,24,16,0.06)',
            display: 'flex', gap: 12, alignItems: 'center',
          }}
        >
          <div style={{
            width: 38, height: 38, flexShrink: 0, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(139,90,43,0.2), rgba(218,165,32,0.3))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(139,90,43,0.3)', fontSize: '1.1rem',
          }}>
            {item.icon}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '0.62rem', fontWeight: 800, textTransform: 'uppercase',
              letterSpacing: 1.2, color: '#8b5a2b', opacity: 0.9, marginBottom: 2
            }}>
              {item.title}
            </div>
            <p style={{ fontSize: '0.82rem', color: '#2b1810', lineHeight: 1.5, fontWeight: 600 }}>
              {item.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── 🎁 Tab 3: Doa & Pesan Birthday Wishes ───
function WishesTab() {
  const containerRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(containerRef.current,
      { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.2)' }
    );
    tl.fromTo(itemsRef.current.filter(Boolean),
      { opacity: 0, x: -15 },
      { opacity: 1, x: 0, stagger: 0.12, duration: 0.45, ease: 'power2.out' },
      "-=0.2"
    );
  }, []);

  const wishes = [
    'semogaa cacaa masii menjadii partner perjalanan hidup achell terusss',
    'semogaa hubungann kitaa makinn eratt n tidaak adaa yang bisaa menjauhkan kita selain jarak sjsbsbsbnsjd',
    'semogaa achell selaluu bahagiaa saat bersamaa cacaaa',
    'semogaa achell mencintaii cacaa selamaa lamaa lamaaa lamaa laamaanyaaa aaaminnn i wsihh zksjsjnsjsjsjsjs'
  ];

  return (
    <div ref={containerRef} style={{
      background: 'linear-gradient(145deg, #ffffff 0%, #fdfbf7 50%, #eeded1 100%)',
      padding: '22px 18px', borderRadius: 20,
      border: '1.5px solid rgba(184,134,11,0.3)',
      boxShadow: '0 8px 32px rgba(43,24,16,0.08), inset 0 0 20px rgba(255,255,255,0.7)',
    }}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <Sparkles size={20} color="#8b5a2b" style={{ marginBottom: 6 }} />
        <h4 style={{
          fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: '#4a2c1d',
          lineHeight: 1.2
        }}>Doa Tulus Untuk Achel 🤲🏻🤍</h4>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {wishes.map((item, i) => (
          <div key={i} ref={(el) => itemsRef.current.push(el)} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
            padding: '12px 14px', background: '#fff', borderRadius: 14,
            boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
            border: '1px solid rgba(139,90,43,0.25)'
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #6e3f19, #b8864e)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem', fontWeight: 700, fontFamily: 'var(--font-display)',
              marginTop: 1
            }}>{i + 1}</div>
            <p style={{ fontSize: '0.82rem', color: '#2b1810', lineHeight: 1.55, flex: 1, fontWeight: 600 }}>
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 📜 Main LoveLetter Component ───
export default function LoveLetter({ onNext }) {
  const [opened, setOpened] = useState(false);
  const [tab, setTab] = useState('letter');
  const envelopeRef = useRef(null);
  const letterRef = useRef(null);
  const sealRef = useRef(null);

  useEffect(() => {
    if (!opened) {
      gsap.fromTo(envelopeRef.current,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.4)' }
      );
    } else {
      if (letterRef.current) {
        gsap.fromTo(letterRef.current,
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.3)' }
        );
      }
    }
  }, [opened]);

  const open = () => {
    if (opened) return;
    const tl = gsap.timeline();
    tl.to(sealRef.current, { scale: 1.3, opacity: 0, duration: 0.3, ease: 'power2.in' });
    tl.to(envelopeRef.current, { y: 60, opacity: 0, scale: 0.9, duration: 0.4, ease: 'power2.in',
      onComplete: () => setOpened(true)
    });
  };

  const tabs = [
    { id: 'letter', label: '💌 Surat' },
    { id: 'reasons', label: '🌿 Impian' },
    { id: 'wishes', label: '✨ Doa' },
  ];

  return (
    <div className="stage">
      {/* Envelope */}
      {!opened && (
        <div ref={envelopeRef} onClick={open} className="glass" style={{
          width: '100%', maxWidth: '350px', padding: '42px 24px', textAlign: 'center',
          cursor: 'pointer', opacity: 0, position: 'relative',
          background: 'linear-gradient(160deg, #fdfbf7 0%, #eeded1 100%)',
          border: '1.5px solid var(--glass-border)',
          boxShadow: '0 16px 48px rgba(43,24,16,0.18)',
        }}>
          {/* Stamp */}
          <div style={{
            position: 'absolute', top: 14, right: 14, width: 38, height: 44,
            border: '2px dashed #b8864e', borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem', opacity: 0.85,
          }}>🤎</div>

          {/* Wax Seal */}
          <div ref={sealRef} className="anim-breathe" style={{
            width: 70, height: 70, borderRadius: '50%', margin: '0 auto 22px',
            background: 'radial-gradient(circle at 40% 35%, #b8864e 0%, #4a2c1d 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 24px rgba(74,44,29,0.45), inset 0 -2px 6px rgba(0,0,0,0.2)',
            border: '3px solid rgba(254,243,199,0.8)',
          }}>
            <Heart size={30} fill="#fff" color="#fff" style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.2))' }} />
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: 'var(--berry)', marginBottom: 6,
          }}>Surat Ulang Tahun</h2>
          <p style={{
            fontFamily: 'var(--font-cute)', fontSize: '0.84rem', color: '#8b5a2b', fontWeight: 600,
          }}>Untuk Achel 🤎✨</p>

          <div style={{
            marginTop: 24, fontSize: '0.75rem', fontWeight: 700,
            background: 'rgba(139,90,43,0.15)', color: '#4a2c1d',
            padding: '8px 18px', borderRadius: 20, display: 'inline-block',
            border: '1.5px solid rgba(139,90,43,0.3)',
          }}>
            Ketuk untuk membuka surat
          </div>
        </div>
      )}

      {/* Opened Letter */}
      {opened && (
        <div ref={letterRef} className="glass" style={{
          width: '100%', maxWidth: '380px', padding: '26px 20px', opacity: 0,
          background: 'linear-gradient(180deg, #ffffff 0%, #fdfbf7 50%, #eeded1 100%)',
          border: '1.5px solid rgba(184,134,11,0.35)',
          boxShadow: '0 16px 48px rgba(43,24,16,0.18)',
        }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 18 }}>
            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: '1.85rem', color: '#4a2c1d',
              lineHeight: 1.15, marginBottom: 4,
            }}>Happy Birthday, Achel! 🎂✨</h1>
            <p style={{
              fontFamily: 'var(--font-cute)', fontSize: '0.78rem', color: '#8b5a2b', fontWeight: 600,
            }}>Pesan hangat dan doa terbaik dari Caca 🤎✨</p>
          </div>

          {/* Navigation */}
          <div style={{
            display: 'flex', background: 'rgba(238,222,209,0.7)', padding: 3,
            borderRadius: 14, marginBottom: 16, gap: 2, border: '1px solid rgba(184,134,11,0.3)',
          }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, padding: '9px 4px', borderRadius: 11, border: 'none',
                background: tab === t.id ? 'linear-gradient(135deg, #6e3f19, #b8864e)' : 'transparent',
                color: tab === t.id ? '#fff' : '#4a2c1d',
                fontFamily: 'var(--font-cute)', fontSize: '0.74rem', fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.2s ease',
              }}>{t.label}</button>
            ))}
          </div>

          {tab === 'letter' && <LetterTab />}
          {tab === 'reasons' && <ImpianTab />}
          {tab === 'wishes' && <WishesTab />}

          {/* CTA Button */}
          <button className="btn-primary" onClick={onNext} style={{ width: '100%', marginTop: 20 }}>
            Lanjutkan ke Momen Lilin 🕯️ <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
