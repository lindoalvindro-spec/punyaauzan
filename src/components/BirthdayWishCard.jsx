import React, { useRef, useEffect } from 'react';
import { Download, RotateCcw, Sparkles, Crown, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';

export default function BirthdayWishCard({ onNext, onRestart }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    
    tl.fromTo(cardRef.current,
      { opacity: 0, y: 50, rotation: 2 },
      { opacity: 1, y: 0, rotation: 0, duration: 1, ease: 'power3.out' }
    );
    
    tl.fromTo('.reveal-el', 
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: 'power2.out' },
      "-=0.4"
    );

    tl.fromTo(frameRef.current,
      { boxShadow: '0 10px 30px rgba(212,163,89,0.1)' },
      { boxShadow: '0 20px 50px rgba(200,59,100,0.2)', duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1 },
      0.5
    );

    // Floating animation for decorative stickers & butterflies
    gsap.to('.float-el', {
      y: -8,
      rotation: 3,
      duration: 2.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    setTimeout(() => {
      confetti({
        particleCount: 100, spread: 100, origin: { y: 0.55 },
        colors: ['#c83b64', '#e85d88', '#f497b5', '#d4a359', '#ffffff'],
        gravity: 0.7, scalar: 0.9,
      });
    }, 800);
  }, []);

  return (
    <div className="stage stage--scroll">
      <div ref={cardRef} style={{
        width: '100%', maxWidth: 380, opacity: 0, position: 'relative',
      }}>
        {/* Main Card Frame */}
        <div ref={frameRef} style={{
          background: 'linear-gradient(135deg, #ffffff 0%, #fffbf8 100%)',
          borderRadius: 28, padding: '14px',
          border: '1.5px solid var(--glass-border)',
          position: 'relative', marginBottom: 24,
          boxShadow: '0 16px 48px rgba(45,16,30,0.12)'
        }}>
          {/* Inner Invitation Border */}
          <div style={{
            border: '1px solid rgba(139,90,43,0.3)', borderRadius: 20,
            padding: '36px 22px', textAlign: 'center', position: 'relative', overflow: 'hidden',
            background: 'radial-gradient(circle at top, #ffffff 0%, #fdfbf7 50%, #eeded1 100%)'
          }}>

            {/* Cute Cat Decor Sticker (Top Left Corner) */}
            <img src="/lucu1 no bg.png" alt="Cute Decor" className="float-el reveal-el" style={{
              position: 'absolute', top: 10, left: 10, width: 75,
              opacity: 0.95, pointerEvents: 'none', zIndex: 10,
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
            }} onError={(e) => e.target.style.display = 'none'} />

            {/* Hearts Cluster (Top Right Corner) */}
            <img src="/gambar 13 no bg 1.png" alt="Hearts" className="reveal-el" style={{
              position: 'absolute', top: 10, right: 10, width: 75,
              opacity: 0.9, pointerEvents: 'none', zIndex: 10,
              filter: 'drop-shadow(0 4px 8px rgba(139,90,43,0.2))'
            }} onError={(e) => e.target.style.display = 'none'} />

            {/* Top Crown & Sparkles Decoration */}
            <div className="reveal-el" style={{ marginBottom: 14, display: 'flex', justifyContent: 'center' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%', background: 'rgba(139,90,43,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(139,90,43,0.3)'
              }}>
                <Crown size={22} color="#8b5a2b" />
              </div>
            </div>

            {/* Circular Photo Frame with Left & Right Butterflies */}
            <div className="reveal-el" style={{ 
              position: 'relative', width: 150, height: 150, margin: '0 auto 20px' 
            }}>
              {/* Left Butterflies Cluster */}
              <img src="/gambar 12 no bg.png" alt="Left Butterflies" className="float-el" style={{
                position: 'absolute', top: 25, left: -35, width: 60,
                zIndex: 5, pointerEvents: 'none', filter: 'drop-shadow(0 4px 10px rgba(139,90,43,0.3))'
              }} onError={(e) => e.target.style.display = 'none'} />

              {/* Right Butterflies Cluster */}
              <img src="/gambar 12 no bg.png" alt="Right Butterflies" className="float-el" style={{
                position: 'absolute', top: 80, right: -45, width: 55,
                zIndex: 5, pointerEvents: 'none', transform: 'scaleX(-1)',
                filter: 'drop-shadow(0 4px 10px rgba(139,90,43,0.3))'
              }} onError={(e) => e.target.style.display = 'none'} />

              <div style={{
                width: 150, height: 150, borderRadius: '50%',
                overflow: 'hidden', border: '4px solid #fff',
                boxShadow: '0 12px 32px rgba(139,90,43,0.3)',
                position: 'relative', zIndex: 1
              }}>
                <img src="/auzan 8.jpeg" alt="Auzan" style={{
                  width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center'
                }} onError={(e) => { e.target.src = '/auzan 8.jpeg'; }} />
              </div>
            </div>

            {/* Typography */}
            <h3 className="reveal-el" style={{
              fontFamily: 'var(--font-cute)', fontSize: '0.8rem', color: '#8b5a2b',
              letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 4, fontWeight: 700
            }}>
              Kartu Ucapan Ulang Tahun 🤎✨
            </h3>
            
            <div className="reveal-el" style={{ textAlign: 'center', marginBottom: 18 }}>
              <h1 style={{
                fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: '#4a2c1d',
                lineHeight: 1, margin: 0
              }}>
                Auzan 🤎✨
              </h1>
            </div>

            {/* Gold Accent Divider */}
            <div className="reveal-el" style={{
              width: 50, height: 1.5, background: '#b8864e', margin: '0 auto 20px', opacity: 0.8
            }} />

            {/* Message */}
            <div className="reveal-el" style={{
              fontFamily: 'var(--font-body)', fontSize: '0.84rem', color: '#2b1810',
              lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic', padding: '14px 16px', fontWeight: 600,
              background: 'rgba(255, 255, 255, 0.75)', borderRadius: 16, border: '1px solid rgba(184, 134, 11, 0.3)',
              textAlign: 'left', maxHeight: '220px', overflowY: 'auto',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.03)'
            }}>
              <p style={{ marginBottom: 12 }}>
                "Sayaang... aku sayang banget sama kamu, mungkin lebih dari yang aku bisa ungkapin. Aku ga akan ninggalin kamu, dalam keadaan apapun. Aku tau aku ga sempurna, tapi aku selalu berusaha buat jadi yang paling kamu andalkan. Kalau kamu capek, butuh tempat cerita, atau butuh di dengar, aku selalu ada di sini. Buat aku kamu itu rumah, tempat dimana hati aku ini selalu ingin pulang, apapun yang terjadi aku mau kita selalu berjuang bareng barengg, sampai semua baik baik aja, i love you so much, and im thankful every day that you're mine🤎"
              </p>
              <p style={{ margin: 0 }}>
                "Kadang aku emang gak cukup peka sampe tanpa sadar aku melukaimu atau bikin kamu kecewa. Aku tahu aku belum sempurna, tapi percayalah rasa sayangku ke kamu selalu tulus. Jika aku salah tolong tegur aku yaa. Jika aku keliru tolong tuntun aku dengan sabar. Aku pengen belajar mencintaimu dengan cara yang lebih baik.. tumbuh menjadi seseorang yang kamu butuhkan.. dan memperbaiki diri sedikit demi sedikit. Jadi tolong, jangan pergi. Tetep di sini temani aku ya?, dan biarkan aku berusaha buat kamu." 🤍✨
              </p>
            </div>

            {/* Sign Off */}
            <div className="reveal-el" style={{ marginBottom: 10 }}>
              <p style={{ fontSize: '0.72rem', color: '#8b5a2b', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1.2, fontWeight: 700 }}>
                With Warmest Love & Best Wishes 🤍✨
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', color: '#4a2c1d' }}>
                Happy 17th Birthday, Auzan 🤎✨
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div style={{
          textAlign: 'center', display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: 12, paddingBottom: 20
        }}>
          <p style={{
            fontSize: '0.78rem', color: 'var(--rose-gold)', fontWeight: 600,
            display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Download size={14} /> Simpan atau screenshot kartu ucapan ini sebagai kenangan 📸
          </p>

          <button className="btn-primary" onClick={onNext} style={{ width: '100%', padding: '15px 20px', fontSize: '0.92rem', marginBottom: 6 }}>
            Lihat Buket Bunga 💐 <ArrowRight size={16} />
          </button>

          <button className="btn-ghost" onClick={onRestart} style={{ 
            padding: '10px 20px', background: 'rgba(255,255,255,0.7)',
            borderRadius: 20, color: 'var(--berry)'
          }}>
            <RotateCcw size={14} /> Ulangi Dari Awal 🔄
          </button>
        </div>
      </div>
    </div>
  );
}
