import { useState } from "react";

/* ============================================================
   EEAR CHURCH WEBSITE — Combined Single-File React Component
   
   HOW TO SPLIT INTO FILES:
   - Copy each section into its own file (App.jsx, components/Navbar.jsx, etc.)
   - Move styles into styles.css and import in App.jsx
   - Install Google Fonts (Playfair Display + Lato) via index.html or @import

   REPLACE PLACEHOLDERS:
   - Photo placeholders: replace .photo-placeholder divs with <img src="...">
   - Map: replace .map-inner div with Google Maps <iframe>
   - Videos: replace .video-thumb divs with embedded <iframe> or <video>
   - Contact info: update phone, email, address in Contact component
   - Leadership: update names, bios in LEADERS array in Leadership component
============================================================ */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
:root{--cream:#FAF7F2;--warm-white:#FFFDF9;--gold:#C8963E;--gold-light:#F0D080;--brown:#5C3D1E;--brown-dark:#3A2210;--forest:#2F5C3F;--forest-light:#4A7C59;--text:#2D2416;--text-soft:#6B5B47;--text-light:#9A8B7A;--border:#E8DDD0;--shadow:0 4px 24px rgba(0,0,0,.09);--shadow-deep:0 8px 40px rgba(0,0,0,.14);--radius:12px;--radius-lg:20px;--transition:.28s cubic-bezier(.4,0,.2,1)}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Lato',sans-serif;background:var(--cream);color:var(--text);line-height:1.7}
h1,h2,h3,h4,h5{font-family:'Playfair Display',serif;line-height:1.3}
button{cursor:pointer;border:none;background:none;font-family:inherit}
ul{list-style:none}
.app{display:flex;flex-direction:column;min-height:100vh}
main{flex:1}
.container{max-width:1200px;margin:0 auto;padding:0 2rem}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
.section{padding:5rem 0}
.center{text-align:center}
.center-btn{text-align:center;margin-top:2.5rem}
.section-tag{display:inline-block;font-size:.75rem;font-weight:700;text-transform:uppercase;letter-spacing:.15em;color:var(--gold);border-bottom:2px solid var(--gold-light);padding-bottom:.15rem;margin-bottom:1rem}
.section-tag.white{color:#fff;border-color:rgba(255,255,255,.4)}
.section-tag.center{display:block}
.section-title{font-size:clamp(1.8rem,3vw,2.8rem);color:var(--brown-dark);margin-bottom:1.25rem}
.section-sub{color:var(--text-soft);font-size:1.05rem;max-width:640px;margin-bottom:3rem}
.section-sub.center{margin:0 auto 3rem}
.btn-primary{display:inline-block;background:var(--gold);color:#fff;font-weight:700;font-size:.9rem;letter-spacing:.05em;padding:.8rem 2rem;border-radius:50px;transition:var(--transition);box-shadow:0 3px 12px rgba(200,150,62,.35);cursor:pointer;border:none;font-family:inherit}
.btn-primary:hover{background:var(--brown-dark);transform:translateY(-2px)}
.btn-outline{display:inline-block;background:transparent;color:var(--gold);font-weight:700;font-size:.9rem;letter-spacing:.05em;padding:.75rem 2rem;border-radius:50px;border:2px solid var(--gold);transition:var(--transition);cursor:pointer;font-family:inherit}
.btn-outline:hover{background:var(--gold);color:#fff;transform:translateY(-2px)}
.btn-full{width:100%;text-align:center}

/* NAV */
.navbar{position:sticky;top:0;z-index:1000;background:rgba(250,247,242,.95);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);box-shadow:0 2px 16px rgba(0,0,0,.07)}
.navbar-inner{max-width:1200px;margin:0 auto;padding:0 2rem;height:70px;display:flex;align-items:center;justify-content:space-between}
.navbar-logo{display:flex;align-items:center;gap:.6rem}
.logo-cross{font-size:1.4rem;color:var(--gold)}
.logo-text{font-family:'Playfair Display',serif;font-size:1.25rem;color:var(--brown-dark);font-weight:600}
.logo-text em{color:var(--gold);font-style:italic}
.nav-links{display:flex;align-items:center;gap:.5rem}
.nav-link{font-size:.88rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text-soft);padding:.4rem .9rem;border-radius:50px;transition:var(--transition)}
.nav-link:hover{color:var(--brown-dark);background:rgba(200,150,62,.1)}
.nav-link.active{color:var(--gold);background:rgba(200,150,62,.12)}
.hamburger{display:none;flex-direction:column;gap:5px;padding:4px}
.ham-line{display:block;width:24px;height:2px;background:var(--brown);border-radius:2px;transition:var(--transition)}

/* HERO */
.hero{position:relative;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:linear-gradient(165deg,#1a0a00 0%,#3d1e00 40%,#1c3820 100%)}
.hero-pattern{position:absolute;inset:0;background:radial-gradient(ellipse at 20% 50%,rgba(200,150,62,.15) 0%,transparent 50%),radial-gradient(ellipse at 80% 20%,rgba(47,92,63,.3) 0%,transparent 50%),radial-gradient(ellipse at 60% 80%,rgba(92,61,30,.2) 0%,transparent 40%)}
.hero-content{position:relative;z-index:2;text-align:center;max-width:800px;padding:2rem;animation:heroFadeUp 1s ease forwards}
@keyframes heroFadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
.hero-eyebrow{font-size:.85rem;letter-spacing:.3em;text-transform:uppercase;color:var(--gold-light);margin-bottom:1rem;opacity:.9}
.hero-title{font-family:'Playfair Display',serif;font-size:clamp(3.5rem,9vw,7rem);font-weight:700;color:#fff;line-height:1.1;margin-bottom:1.5rem;text-shadow:0 4px 30px rgba(0,0,0,.4)}
.hero-verse{font-size:1.05rem;color:rgba(255,255,255,.7);font-style:italic;font-family:'Playfair Display',serif;margin-bottom:2.5rem;max-width:560px;margin-left:auto;margin-right:auto}
.hero-cta{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap}
.hero-cta .btn-outline{border-color:rgba(255,255,255,.5);color:#fff}
.hero-cta .btn-outline:hover{background:rgba(255,255,255,.15);color:#fff}
.hero-scroll-hint{position:absolute;bottom:2rem;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.4rem;color:rgba(255,255,255,.4);font-size:.7rem;letter-spacing:.15em;text-transform:uppercase}
.scroll-line{width:1px;height:40px;background:linear-gradient(to bottom,rgba(255,255,255,.4),transparent);animation:scrollPulse 2s ease infinite}
@keyframes scrollPulse{0%,100%{opacity:.4}50%{opacity:1}}

/* MISSION */
.mission-strip{background:var(--brown-dark);padding:2.5rem 0}
.mission-inner{max-width:1200px;margin:0 auto;padding:0 2rem;display:flex;align-items:center;justify-content:center}
.mission-item{flex:1;text-align:center;padding:1.5rem 2rem;color:#fff}
.mission-item h3{font-family:'Playfair Display',serif;font-size:1.3rem;color:var(--gold-light);margin:.5rem 0 .25rem}
.mission-item p{color:rgba(255,255,255,.65);font-size:.9rem}
.mission-icon{font-size:1.8rem}
.mission-divider{width:1px;height:60px;background:rgba(255,255,255,.15)}

/* ABOUT */
.about-section{background:var(--warm-white)}
.about-text p{color:var(--text-soft);margin-bottom:1.2rem}
.about-visual{display:flex;justify-content:center}
.about-card{width:300px;height:300px;border-radius:50%;background:linear-gradient(135deg,var(--forest) 0%,var(--brown) 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 20px 60px rgba(47,92,63,.35);position:relative}
.about-card::before{content:'';position:absolute;inset:-8px;border-radius:50%;border:2px dashed rgba(200,150,62,.3)}
.about-card-inner{text-align:center;color:#fff}
.card-year{display:block;font-size:.75rem;letter-spacing:.2em;text-transform:uppercase;opacity:.7}
.card-number{display:block;font-family:'Playfair Display',serif;font-size:3rem;font-weight:700;line-height:1}
.card-subtitle{display:block;font-size:.8rem;opacity:.75;letter-spacing:.1em;margin-top:.5rem}

/* VIDEO */
.video-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:2.5rem}
.video-card{background:#fff;border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow);transition:var(--transition)}
.video-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-deep)}
.video-thumb{height:180px;background:linear-gradient(135deg,var(--brown-dark) 0%,var(--forest) 100%);display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer}
.video-icon{font-size:2.5rem;opacity:.4}
.play-btn{position:absolute;width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,.95);display:flex;align-items:center;justify-content:center;font-size:1.1rem;color:var(--brown);box-shadow:0 4px 20px rgba(0,0,0,.25);transition:var(--transition);padding-left:4px}
.video-thumb:hover .play-btn{transform:scale(1.1);background:var(--gold);color:#fff}
.video-info{padding:1.25rem}
.video-info h4{font-family:'Playfair Display',serif;font-size:1.05rem;color:var(--brown-dark);margin-bottom:.3rem}
.video-info p{font-size:.85rem;color:var(--text-light)}

/* ANNOUNCEMENTS */
.announce-section{background:var(--warm-white)}
.announce-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem}
.announce-card{display:flex;gap:1.25rem;background:#fff;border-radius:var(--radius);padding:1.5rem;box-shadow:var(--shadow);border-left:4px solid var(--gold);transition:var(--transition)}
.announce-card:hover{transform:translateX(4px)}
.announce-date{font-weight:700;font-size:.78rem;color:var(--gold);white-space:nowrap;text-transform:uppercase;letter-spacing:.05em;min-width:80px;padding-top:.2rem}
.announce-body h4{font-family:'Playfair Display',serif;font-size:1rem;color:var(--brown-dark);margin-bottom:.3rem}
.announce-body p{font-size:.88rem;color:var(--text-soft)}

/* QUICK */
.quick-section{background:linear-gradient(135deg,var(--brown-dark) 0%,var(--forest) 100%)}
.quick-section .section-title{color:#fff}
.quick-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5rem;margin-top:2.5rem}
.quick-card{background:rgba(12, 255, 235, 0.08);border:1px solid rgba(49, 214, 255, 0.92);border-radius:var(--radius-lg);padding:2rem 1.5rem;text-align:center;color:#fff;transition:var(--transition)}
.quick-card:hover{background:rgba(0, 204, 255, 0.15);transform:translateY(-5px)}
.quick-icon{font-size:2.5rem;display:block;margin-bottom:1rem}
.quick-card h4{font-family:'Playfair Display',serif;font-size:1.1rem;margin-bottom:.4rem}
.quick-card p{font-size:.85rem;color:rgba(255,255,255,.6);margin-bottom:1rem}
.quick-arrow{color:var(--gold-light);font-size:1.2rem}

/* PAGE HERO */
.page-hero{padding:8rem 2rem 5rem;background:linear-gradient(160deg,var(--brown-dark) 0%,#1a0a00 50%,var(--forest) 100%);text-align:center;position:relative;overflow:hidden}
.page-hero::before{content:'✝';position:absolute;font-size:20rem;color:rgba(105, 212, 255, 0.03);top:50%;left:50%;transform:translate(-50%,-50%);font-family:serif}
.page-hero--warm{background:linear-gradient(160deg,#8B5E3C 0%,#3A2210 50%,#2F5C3F 100%)}
.page-hero--deep{background:linear-gradient(160deg,#1a2040 0%,#0d1630 50%,#1a2040 100%)}
.page-hero--green{background:linear-gradient(160deg,#1c3820 0%,#0d2214 50%,#1c3820 100%)}
.page-hero--stone{background:linear-gradient(160deg,#3d3328 0%,#1c1810 50%,#2d3a28 100%)}
.page-hero-content{position:relative;z-index:2;max-width:700px;margin:0 auto}
.page-hero-title{font-family:'Playfair Display',serif;font-size:clamp(2.5rem,5vw,4rem);color:#fff;margin-bottom:1rem}
.page-hero-sub{color:rgba(255,255,255,.7);font-size:1.05rem;max-width:500px;margin:0 auto}

/* LEADERSHIP */
.leadership-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:2.5rem}
.leader-card{background:#fff;border-radius:var(--radius-lg);padding:2rem;box-shadow:var(--shadow);transition:var(--transition);display:flex;flex-direction:column;align-items:center;text-align:center}
.leader-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-deep)}
.leader-avatar{width:90px;height:90px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:1.8rem;font-weight:700;color:#fff;margin-bottom:1.25rem;box-shadow:0 4px 16px rgba(0,0,0,.2)}
.leader-info h3{font-size:1.15rem;color:var(--brown-dark);margin-bottom:.3rem}
.leader-role{display:inline-block;font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--gold);margin-bottom:.75rem}
.leader-info p{font-size:.88rem;color:var(--text-soft)}
.committee-section{background:var(--warm-white)}
.committee-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:2.5rem}
.committee-card{background:#fff;border-radius:var(--radius);padding:1.5rem;text-align:center;box-shadow:var(--shadow);border-top:3px solid var(--gold);transition:var(--transition)}
.committee-card:hover{transform:translateY(-3px)}
.committee-icon{color:var(--gold);font-size:1.2rem;margin-bottom:.75rem}
.committee-card h4{font-family:'Playfair Display',serif;font-size:1rem;color:var(--brown-dark);margin-bottom:.25rem}
.committee-card span{font-size:.82rem;color:var(--text-light)}

/* GALLERY */
.tab-bar{display:flex;gap:1rem;margin-bottom:2.5rem;background:#fff;padding:.4rem;border-radius:50px;width:fit-content;box-shadow:var(--shadow)}
.tab-btn{padding:.6rem 1.5rem;border-radius:50px;font-size:.88rem;font-weight:700;color:var(--text-soft);transition:var(--transition)}
.tab-btn.active{background:var(--gold);color:#fff}
.tab-btn:hover:not(.active){background:rgba(77, 199, 255, 0.29)}
.gallery-intro{background:rgba(85, 193, 255, 0.42);border-left:3px solid var(--gold);padding:1rem 1.5rem;border-radius:0 var(--radius) var(--radius) 0;margin-bottom:2rem;color:var(--text-soft)}
.photo-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1.25rem}
.photo-card{border-radius:var(--radius);overflow:hidden;box-shadow:var(--shadow);transition:var(--transition)}
.photo-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-deep)}
.photo-placeholder{height:200px;background:var(--card-bg,#f0e8dc);display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer}
.photo-icon{font-size:3rem;opacity:.5}
.photo-overlay{position:absolute;inset:0;background:rgb(0, 174, 218);display:flex;align-items:center;justify-content:center;opacity:0;transition:var(--transition);color:#fff;font-size:.85rem;font-weight:700;letter-spacing:.05em}
.photo-placeholder:hover .photo-overlay{opacity:1}
.photo-label{padding:.75rem 1rem;font-size:.85rem;color:var(--text-soft);background:#fff;text-align:center;font-weight:600}
.gallery-note{margin-top:2.5rem;padding:1.25rem 1.5rem;background:#f8f4f0;border-radius:var(--radius);border:1px dashed var(--border);font-size:.85rem;color:var(--text-light)}
.gallery-note code{background:rgba(4, 128, 177, 0.98);padding:.1rem .4rem;border-radius:4px}

/* EVENTS */
.events-list{display:flex;flex-direction:column;gap:1.5rem;margin-top:2.5rem}
.event-card{display:flex;gap:2rem;background:#fff;border-radius:var(--radius-lg);padding:2rem;box-shadow:var(--shadow);transition:var(--transition);position:relative;overflow:hidden;align-items:flex-start}
.event-card:hover{transform:translateX(4px);box-shadow:var(--shadow-deep)}
.event-line{position:absolute;left:0;top:0;bottom:0;width:5px}
.event-date{display:flex;flex-direction:column;align-items:center;background:var(--cream);border-radius:var(--radius);padding:.75rem 1.25rem;min-width:70px;text-align:center;flex-shrink:0}
.event-month{font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--gold)}
.event-day{font-family:'Playfair Display',serif;font-size:2rem;font-weight:700;color:var(--brown-dark);line-height:1}
.event-body{flex:1}
.event-body h3{font-size:1.2rem;color:var(--brown-dark);margin-bottom:.5rem}
.event-body p{font-size:.9rem;color:var(--text-soft)}
.event-meta{display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:.6rem}
.event-type{font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;padding:.2rem .6rem;border-radius:50px;background:#FFF8E1}
.event-time,.event-location{font-size:.82rem;color:var(--text-light)}
.service-times{background:var(--warm-white)}
.service-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:2.5rem}
.service-card{background:var(--brown-dark);color:#fff;border-radius:var(--radius-lg);padding:2rem;box-shadow:var(--shadow)}
.service-card h3{font-size:1.3rem;color:var(--gold-light);margin-bottom:1rem;border-bottom:1px solid rgba(63, 217, 255, 0.98);padding-bottom:.75rem}
.service-card ul li{padding:.5rem 0;border-bottom:1px solid rgba(7, 247, 255, 0.08);font-size:.92rem;color:rgba(255,255,255,.8)}
.service-card ul li:last-child{border:none}

/* CONTACT */
.contact-info h2,.contact-form-wrap h2{font-size:1.8rem;color:var(--brown-dark);margin-bottom:2rem}
.contact-block{display:flex;gap:1rem;margin-bottom:1.5rem;align-items:flex-start}
.contact-ico{font-size:1.4rem;flex-shrink:0;margin-top:.2rem}
.contact-block h4{font-family:'Playfair Display',serif;font-size:1rem;color:var(--brown-dark);margin-bottom:.25rem}
.contact-block p{font-size:.9rem;color:var(--text-soft);line-height:1.6}
.map-placeholder{margin-top:2rem;border-radius:var(--radius-lg);overflow:hidden;border:2px dashed var(--border);background:#f5f0ea}
.map-inner{padding:3rem 2rem;text-align:center;color:var(--text-light)}
.map-icon{font-size:3rem;display:block;margin-bottom:.75rem}
.map-hint{font-size:.8rem;margin-top:.5rem;color:var(--text-light);font-style:italic}
.contact-form-wrap{background:#fff;border-radius:var(--radius-lg);padding:2.5rem;box-shadow:var(--shadow)}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem}
.form-group{display:flex;flex-direction:column;gap:.4rem;margin-bottom:1rem}
.form-group label{font-size:.82rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--text-soft)}
.form-group input,.form-group select,.form-group textarea{padding:.8rem 1rem;border:1.5px solid var(--border);border-radius:var(--radius);font-family:inherit;font-size:.92rem;color:var(--text);background:var(--cream);transition:var(--transition);resize:vertical}
.form-group input:focus,.form-group select:focus,.form-group textarea:focus{outline:none;border-color:var(--gold);background:#fff;box-shadow:0 0 0 3px rgba(200,150,62,.12)}
.form-success{text-align:center;padding:3rem 2rem;color:var(--forest)}
.form-success span{font-size:3rem;display:block;margin-bottom:1rem}
.form-success h3{font-size:1.5rem;margin-bottom:.75rem}
.form-success p{color:var(--text-soft);margin-bottom:1.5rem}

/* FACILITIES */
.facilities-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;margin-top:2.5rem}
.facility-card{background:var(--card-bg,#fff);border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow);transition:var(--transition);position:relative}
.facility-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-deep)}
.facility-img{height:180px;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;background-color:var(--card-bg)}
.facility-icon{font-size:3.5rem}
.facility-overlay{position:absolute;inset:0;background:rgba(14, 239, 255, 0.8);display:flex;align-items:center;justify-content:center;opacity:0;transition:var(--transition);color:#fff;font-size:.85rem}
.facility-img:hover .facility-overlay{opacity:1}
.facility-body{padding:1.5rem}
.facility-header{display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem;margin-bottom:.75rem}
.facility-body h3{font-size:1.1rem;color:var(--brown-dark)}
.facility-cap{font-size:.75rem;background:rgba(15, 223, 212, 0.9);color:var(--brown);padding:.2rem .6rem;border-radius:50px;white-space:nowrap;font-weight:700}
.facility-body p{font-size:.88rem;color:var(--text-soft)}
.facility-accent-bar{height:4px;width:100%}
.booking-section{background:var(--brown-dark)}
.booking-inner{display:flex;align-items:center;gap:4rem}
.booking-text h2{font-family:'Playfair Display',serif;font-size:2rem;color:var(--gold-light);margin-bottom:1rem}
.booking-text p{color:rgba(37, 222, 255, 0.7);margin-bottom:.75rem}
.booking-cta{display:flex;flex-direction:column;gap:1rem;flex-shrink:0}
.booking-detail{display:flex;align-items:center;gap:.75rem;color:#fff;font-size:1rem;background:rgba(255,255,255,.08);padding:.75rem 1.5rem;border-radius:var(--radius);border:1px solid rgba(255,255,255,.1)}

/* FOOTER */
.footer{background:var(--brown-dark);border-top:1px solid rgba(108, 213, 231, 0.84);padding:3rem 0 2rem}
.footer-inner{max-width:1200px;margin:0 auto;padding:0 2rem;display:flex;flex-direction:column;align-items:center;gap:1.75rem;text-align:center}
.footer-brand{display:flex;align-items:center;gap:.75rem}
.footer-cross{font-size:2rem;color:var(--gold)}
.footer-name{font-family:'Playfair Display',serif;font-size:1.3rem;color:#fff}
.footer-tagline{font-size:.78rem;color:rgba(65, 180, 189, 0.45);letter-spacing:.2em;text-transform:uppercase}
.footer-links{display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center}
.footer-link{color:rgba(104, 248, 248, 0.69);font-size:.82rem;padding:.3rem .75rem;border-radius:50px;transition:var(--transition);text-transform:capitalize}
.footer-link:hover{color:var(--gold-light);background:rgba(41, 152, 204, 0.9)}
.footer-copy{font-size:.78rem;color:rgb(25, 192, 243)}

/* RESPONSIVE */
@media(max-width:1024px){.leadership-grid,.committee-grid{grid-template-columns:repeat(2,1fr)}.quick-grid{grid-template-columns:repeat(2,1fr)}.photo-grid{grid-template-columns:repeat(3,1fr)}.facilities-grid{grid-template-columns:repeat(2,1fr)}.video-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:768px){.hamburger{display:flex}.nav-links{display:none;position:absolute;top:70px;left:0;right:0;background:rgba(250,247,242,.98);flex-direction:column;padding:1rem 2rem 2rem;border-bottom:1px solid var(--border);box-shadow:0 8px 24px rgba(0,0,0,.1);gap:.25rem}.nav-links.open{display:flex}.navbar{position:relative}.two-col{grid-template-columns:1fr;gap:2rem}.mission-inner{flex-direction:column}.mission-divider{width:60px;height:1px}.leadership-grid{grid-template-columns:1fr}.committee-grid{grid-template-columns:repeat(2,1fr)}.quick-grid{grid-template-columns:repeat(2,1fr)}.photo-grid{grid-template-columns:repeat(2,1fr)}.facilities-grid{grid-template-columns:1fr}.video-grid{grid-template-columns:1fr}.service-grid{grid-template-columns:1fr}.announce-grid{grid-template-columns:1fr}.form-row{grid-template-columns:1fr}.contact-layout.two-col{grid-template-columns:1fr}.booking-inner{flex-direction:column;gap:2rem}.about-card{width:220px;height:220px}.event-card{flex-direction:column;gap:1rem}.tab-bar{flex-direction:column;width:100%}}
@media(max-width:480px){.section{padding:3rem 0}.photo-grid{grid-template-columns:1fr}.committee-grid{grid-template-columns:1fr}.quick-grid{grid-template-columns:1fr}}
`;

// ─────────────────────────────────────────
// DATA
// ─────────────────────────────────────────
const LEADERS = [
  { name:"Rev. Daniel Mwangi", role:"Senior Pastor", bio:"Rev. Mwangi has led our congregation for over 15 years with vision, compassion, and deep biblical wisdom. He holds a Master of Divinity and is passionate about discipleship.", initials:"DM", color:"#8B5E3C" },
  { name:"Pastor Sarah Kamau", role:"Associate Pastor", bio:"Pastor Sarah oversees our women's ministry and counselling services. Her gentle spirit and strong teaching gift have been a blessing to many.", initials:"SK", color:"#4A7C59" },
  { name:"Deacon James Ouma", role:"Head Deacon", bio:"Deacon James coordinates our outreach programs and community service initiatives. He ensures the practical needs of our congregation and community are met.", initials:"JO", color:"#2C5282" },
  { name:"Elder Ruth Njeri", role:"Church Elder", bio:"Elder Ruth brings wisdom and spiritual maturity to our elder board. She leads our prayer ministry and mentors young women in the faith.", initials:"RN", color:"#744C91" },
  { name:"Br. Michael Otieno", role:"Worship Director", bio:"Michael leads our vibrant worship team every Sunday, creating an atmosphere of heartfelt praise. He has a gift for connecting the congregation through music.", initials:"MO", color:"#C05621" },
  { name:"Sis. Grace Wanjiku", role:"Children's Ministry Lead", bio:"Grace has a deep love for nurturing young hearts in the faith. She leads our Sunday School program with creativity, energy, and purpose.", initials:"GW", color:"#2B7A6F" },
];

const COMMITTEE = [
  { name:"Mr. Peter Kariuki", role:"Finance Committee Chair" },
  { name:"Mrs. Agnes Akinyi", role:"Women's Committee Chair" },
  { name:"Mr. Brian Mwenda", role:"Youth Committee Chair" },
  { name:"Mrs. Lilian Chebet", role:"Ushering Committee" },
  { name:"Mr. Samuel Kiprop", role:"Media & Communications" },
  { name:"Mrs. Naomi Gitahi", role:"Hospitality Committee" },
];

const SUNDAY_SCHOOL = [
  { label:"Nativity Play 2024", color:"#FFE4B5", icon:"🎭" },
  { label:"Arts & Crafts Day", color:"#E8F5E9", icon:"🎨" },
  { label:"Bible Story Time", color:"#E3F2FD", icon:"📖" },
  { label:"Children's Choir", color:"#FCE4EC", icon:"🎵" },
  { label:"Sports Day Fun", color:"#F3E5F5", icon:"⚽" },
  { label:"End of Year Graduation", color:"#FFF3E0", icon:"🎓" },
];

const GENERAL_PHOTOS = [
  { label:"Easter Sunday 2024", color:"#E8F5E9", icon:"✝" },
  { label:"Church Anniversary", color:"#E3F2FD", icon:"🎉" },
  { label:"Baptism Service", color:"#E8EAF6", icon:"💧" },
  { label:"Community Outreach", color:"#FFF8E1", icon:"🤝" },
  { label:"Christmas Service", color:"#FCE4EC", icon:"⭐" },
  { label:"Worship Night", color:"#F3E5F5", icon:"🙏" },
  { label:"Prayer Retreat", color:"#E0F7FA", icon:"🕊" },
  { label:"Youth Camp", color:"#FFF3E0", icon:"🏕" },
];

const EVENTS = [
  { month:"MAR", day:"2", title:"Sunday Morning Worship", time:"9:00 AM – 12:00 PM", location:"Main Sanctuary", type:"Worship", desc:"Join us for our weekly Sunday worship service featuring praise, prayer, and the preaching of God's Word. All are welcome!", color:"#8B5E3C" },
  { month:"MAR", day:"5", title:"Midweek Bible Study", time:"6:30 PM – 8:00 PM", location:"Fellowship Hall", type:"Study", desc:"A deep and engaging study through the Psalms. Bring your Bible and a heart ready to learn.", color:"#4A7C59" },
  { month:"MAR", day:"8", title:"Youth Outreach Program", time:"8:00 AM – 4:00 PM", location:"Community Grounds", type:"Outreach", desc:"Our youth will be serving the local community through various service projects. Volunteers of all ages are welcome.", color:"#2C5282" },
  { month:"MAR", day:"15", title:"Women's Fellowship", time:"10:00 AM – 1:00 PM", location:"Room 3", type:"Fellowship", desc:"A time of fellowship, sharing, and encouragement for all the women of our congregation.", color:"#744C91" },
  { month:"MAR", day:"16", title:"Children's Day Celebration", time:"9:00 AM – 1:00 PM", location:"Main Sanctuary", type:"Special", desc:"A joyful celebration honoring our Sunday school children. Expect special performances, activities, and lots of fun!", color:"#C05621" },
  { month:"MAR", day:"21", title:"Prayer Night", time:"7:00 PM – 9:00 PM", location:"Main Sanctuary", type:"Prayer", desc:"Come together for a night of corporate prayer and intercession for our church, families, and nation.", color:"#2B7A6F" },
  { month:"MAR", day:"29", title:"Easter Sunday Service", time:"8:00 AM & 10:30 AM", location:"Main Sanctuary", type:"Special", desc:"Celebrate the resurrection of our Lord Jesus Christ with two special services. Invite a friend!", color:"#8B5E3C" },
];

const FACILITIES = [
  { name:"Main Sanctuary", desc:"Our beautiful main sanctuary seats over 500 worshippers and is equipped with a professional sound system and comfortable seating.", capacity:"500+", icon:"🏛", color:"#FFF3E0", accent:"#C05621" },
  { name:"Fellowship Hall", desc:"A large multipurpose hall used for community events, receptions, and midweek programs. Fully equipped with kitchen facilities.", capacity:"200", icon:"🤝", color:"#E8F5E9", accent:"#4A7C59" },
  { name:"Sunday School Classrooms", desc:"Bright and welcoming classrooms designed for our children's ministry. Each room is age-appropriate with educational materials.", capacity:"30 per room", icon:"🎨", color:"#E3F2FD", accent:"#2C5282" },
  { name:"Conference Room", desc:"A professional meeting space for leadership meetings, counselling sessions, and small group studies.", capacity:"20", icon:"💼", color:"#F3E5F5", accent:"#744C91" },
  { name:"Prayer Chapel", desc:"A quiet, intimate space dedicated to prayer and personal reflection. Open throughout the week for personal devotion.", capacity:"30", icon:"🙏", color:"#E0F7FA", accent:"#2B7A6F" },
  { name:"Church Grounds", desc:"Expansive outdoor grounds with a landscaped garden, parking area, and open space for outdoor events and activities.", capacity:"Unlimited", icon:"🌳", color:"#FFF8E1", accent:"#8B5E3C" },
];

// ─────────────────────────────────────────
// PAGE COMPONENTS
// ─────────────────────────────────────────

function Home({ navigate }) {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-bg"><div className="hero-pattern"></div></div>
        <div className="hero-content">
          <p className="hero-eyebrow">Welcome to</p>
          <h1 className="hero-title">EEAR Kagarama Church</h1>
          <p className="hero-verse">"For where two or three gather in my name, there am I with them." — Matthew 18:20</p>
          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate("events")}>Upcoming Events</button>
            <button className="btn-outline" onClick={() => navigate("contact")}>Find Us</button>
          </div>
        </div>
        <div className="hero-scroll-hint"><span>Scroll</span><div className="scroll-line"></div></div>
      </section>

      <section className="mission-strip">
        <div className="mission-inner">
          <div className="mission-item"><span className="mission-icon">✝</span><h3>Faith</h3><p>Rooted in scripture, growing in trust</p></div>
          <div className="mission-divider"></div>
          <div className="mission-item"><span className="mission-icon">🕊</span><h3>Community</h3><p>Welcoming all with open arms</p></div>
          <div className="mission-divider"></div>
          <div className="mission-item"><span className="mission-icon">🌿</span><h3>Outreach</h3><p>Serving our neighbours and beyond</p></div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container two-col">
          <div className="about-text">
            <span className="section-tag">Our Story</span>
            <h2 className="section-title">A Community Built on Love</h2>
            <p>EEAR Church is a vibrant, welcoming congregation dedicated to proclaiming the Gospel, nurturing spiritual growth, and serving our community with compassion and purpose.</p>
            <p>Whether you are a lifelong believer or just beginning your spiritual journey, you will find a home with us. Join us every Sunday as we worship together, learn from God's Word, and build lasting friendships.</p>
            <button className="btn-primary" onClick={() => navigate("leadership")}>Meet Our Leadership</button>
          </div>
          <div className="about-visual">
            <div className="about-card">
              <div className="about-card-inner">
                <span className="card-year">Est.</span>
                <span className="card-number">EEAR</span>
                <span className="card-subtitle">Church Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section video-section">
        <div className="container">
          <span className="section-tag center">Watch & Listen</span>
          <h2 className="section-title center">Promotional Videos</h2>
          <p className="section-sub center">Experience the warmth of our church community through our featured videos.</p>
          <div className="video-grid">
            {[{title:"Welcome Message",desc:"A word from our Pastor",icon:"🎙"},{title:"Sunday Service Highlights",desc:"Experience our worship",icon:"🎵"},{title:"Member Testimonials",desc:"Stories of transformation",icon:"💬"}].map((v,i) => (
              <div key={i} className="video-card">
                <div className="video-thumb">
                  <span className="video-icon">{v.icon}</span>
                  <div className="play-btn">▶</div>
                </div>
                <div className="video-info"><h4>{v.title}</h4><p>{v.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section announce-section">
        <div className="container">
          <span className="section-tag">Stay Updated</span>
          <h2 className="section-title">Latest Announcements</h2>
          <div className="announce-grid">
            {[
              {date:"Sun, Mar 2",title:"Sunday Morning Service",desc:"Join us at 9:00 AM for our weekly worship service. All are welcome!"},
              {date:"Wed, Mar 5",title:"Midweek Bible Study",desc:"Deep dive into the Book of Psalms every Wednesday at 6:30 PM."},
              {date:"Sat, Mar 8",title:"Youth Outreach Day",desc:"Our youth ministry will be serving the local community. Volunteers needed."},
              {date:"Sun, Mar 16",title:"Children's Day Celebration",desc:"A special service celebrating our Sunday school children and families."},
            ].map((a,i) => (
              <div key={i} className="announce-card">
                <div className="announce-date">{a.date}</div>
                <div className="announce-body"><h4>{a.title}</h4><p>{a.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="center-btn"><button className="btn-outline" onClick={() => navigate("events")}>View Full Calendar →</button></div>
        </div>
      </section>

      <section className="section quick-section">
        <div className="container">
          <h2 className="section-title center">Explore Our Church</h2>
          <div className="quick-grid">
            {[{page:"gallery",icon:"📸",label:"Photo Gallery",desc:"Life captured in moments"},{page:"facilities",icon:"🏛",label:"Our Facilities",desc:"Tour our beautiful space"},{page:"events",icon:"📅",label:"Events Calendar",desc:"Plan your next visit"},{page:"contact",icon:"📍",label:"Find Us",desc:"Location & directions"}].map((q,i) => (
              <button key={i} className="quick-card" onClick={() => navigate(q.page)}>
                <span className="quick-icon">{q.icon}</span>
                <h4>{q.label}</h4>
                <p>{q.desc}</p>
                <span className="quick-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Leadership() {
  return (
    <div className="page">
      <div className="page-hero">
        <div className="page-hero-content">
          <span className="section-tag white">Our People</span>
          <h1 className="page-hero-title">Church Leadership</h1>
          <p className="page-hero-sub">Meet the dedicated servants guiding our congregation forward in faith and love.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <span className="section-tag">Pastoral Team</span>
          <h2 className="section-title">Our Pastors & Elders</h2>
          <div className="leadership-grid">
            {LEADERS.map((l,i) => (
              <div key={i} className="leader-card">
                <div className="leader-avatar" style={{backgroundColor:l.color}}><span>{l.initials}</span></div>
                <div className="leader-info"><h3>{l.name}</h3><span className="leader-role">{l.role}</span><p>{l.bio}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section committee-section">
        <div className="container">
          <span className="section-tag">Serving Together</span>
          <h2 className="section-title">Church Committee</h2>
          <p className="section-sub">Our church committees are the backbone of our ministry, ensuring every area of church life is cared for.</p>
          <div className="committee-grid">
            {COMMITTEE.map((c,i) => (
              <div key={i} className="committee-card">
                <div className="committee-icon">✦</div>
                <h4>{c.name}</h4>
                <span>{c.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Gallery() {
  const [tab, setTab] = useState("general");
  return (
    <div className="page">
      <div className="page-hero page-hero--warm">
        <div className="page-hero-content">
          <span className="section-tag white">Visual Stories</span>
          <h1 className="page-hero-title">Photo Gallery</h1>
          <p className="page-hero-sub">Capturing the joy, love, and life of our church community.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="tab-bar">
            <button className={`tab-btn ${tab==="general"?"active":""}`} onClick={() => setTab("general")}>General Church Gallery</button>
            <button className={`tab-btn ${tab==="sunday"?"active":""}`} onClick={() => setTab("sunday")}>Sunday School Children</button>
          </div>
          {tab==="sunday" && <div className="gallery-intro"><p>A special gallery celebrating our Sunday school children — their energy, joy, and growing faith inspire us all.</p></div>}
          <div className="photo-grid">
            {(tab==="general" ? GENERAL_PHOTOS : SUNDAY_SCHOOL).map((photo,i) => (
              <div key={i} className="photo-card">
                <div className="photo-placeholder" style={{"--card-bg":photo.color}}>
                  <span className="photo-icon">{photo.icon}</span>
                  <div className="photo-overlay"><span>View Photo</span></div>
                </div>
                <p className="photo-label">{photo.label}</p>
              </div>
            ))}
          </div>
          <div className="gallery-note"><p>📸 Replace <code>photo-placeholder</code> backgrounds with actual <code>&lt;img&gt;</code> tags when adding real photos.</p></div>
        </div>
      </section>
    </div>
  );
}

function Events() {
  return (
    <div className="page">
      <div className="page-hero page-hero--deep">
        <div className="page-hero-content">
          <span className="section-tag white">Plan Your Visit</span>
          <h1 className="page-hero-title">Events & Calendar</h1>
          <p className="page-hero-sub">Stay connected with everything happening at EEAR Church.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <span className="section-tag">Coming Up</span>
          <h2 className="section-title">Upcoming Events</h2>
          <div className="events-list">
            {EVENTS.map((e,i) => (
              <div key={i} className="event-card">
                <div className="event-line" style={{backgroundColor:e.color}}></div>
                <div className="event-date">
                  <span className="event-month">{e.month}</span>
                  <span className="event-day">{e.day}</span>
                </div>
                <div className="event-body">
                  <div className="event-meta">
                    <span className="event-type">{e.type}</span>
                    <span className="event-time">⏰ {e.time}</span>
                    <span className="event-location">📍 {e.location}</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section service-times">
        <div className="container">
          <span className="section-tag">Weekly Schedule</span>
          <h2 className="section-title">Regular Service Times</h2>
          <div className="service-grid">
            {[{day:"Sunday",services:["Sunday School — 8:00 AM","Morning Worship — 9:00 AM","Youth Service — 4:00 PM"]},{day:"Wednesday",services:["Bible Study — 6:30 PM"]},{day:"Friday",services:["Prayer Meeting — 6:00 PM"]}].map((s,i) => (
              <div key={i} className="service-card">
                <h3>{s.day}</h3>
                <ul>{s.services.map((srv,j) => <li key={j}>{srv}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({name:"",email:"",phone:"",subject:"General Inquiry",message:""});
  const [sent, setSent] = useState(false);
  const handleChange = (e) => setForm({...form,[e.target.name]:e.target.value});
  const handleSubmit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <div className="page">
      <div className="page-hero page-hero--green">
        <div className="page-hero-content">
          <span className="section-tag white">We'd Love to Hear From You</span>
          <h1 className="page-hero-title">Contact Us</h1>
          <p className="page-hero-sub">Whether you have a question, prayer request, or just want to say hello — reach out!</p>
        </div>
      </div>
      <section className="section">
        <div className="container two-col contact-layout" style={{alignItems:"flex-start"}}>
          <div className="contact-info">
            <h2>Get in Touch</h2>
            {[{ico:"📍",title:"Our Address",body:"123 Church Road, Nairobi, Kenya\nP.O. Box 00100 – 12345"},{ico:"📞",title:"Phone Numbers",body:"+254 700 000 000\n+254 720 000 001"},{ico:"✉️",title:"Email",body:"info@eearchurch.org\npastor@eearchurch.org"},{ico:"🕐",title:"Office Hours",body:"Mon – Fri: 9:00 AM – 5:00 PM\nSaturday: 10:00 AM – 2:00 PM\nSunday: After Services"}].map((c,i) => (
              <div key={i} className="contact-block">
                <span className="contact-ico">{c.ico}</span>
                <div><h4>{c.title}</h4><p style={{whiteSpace:"pre-line"}}>{c.body}</p></div>
              </div>
            ))}
            <div className="map-placeholder">
              <div className="map-inner">
                <span className="map-icon">🗺</span>
                <p><strong>Google Maps</strong></p>
                <p className="map-hint">Replace with: &lt;iframe src="https://maps.google.com/maps?q=YOUR_ADDRESS&output=embed"&gt;</p>
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            <h2>Send a Message</h2>
            {sent ? (
              <div className="form-success">
                <span>✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We will get back to you shortly.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group"><label>Full Name</label><input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required /></div>
                  <div className="form-group"><label>Email Address</label><input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label>Phone (Optional)</label><input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+254 700 000 000" /></div>
                  <div className="form-group"><label>Subject</label>
                    <select name="subject" value={form.subject} onChange={handleChange}>
                      {["General Inquiry","Prayer Request","Event Information","Membership","Other"].map(o => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group"><label>Message</label><textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows={5} required></textarea></div>
                <button type="submit" className="btn-primary btn-full">Send Message ✉️</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Facilities() {
  return (
    <div className="page">
      <div className="page-hero page-hero--stone">
        <div className="page-hero-content">
          <span className="section-tag white">Our Space</span>
          <h1 className="page-hero-title">Church Facilities</h1>
          <p className="page-hero-sub">Explore the beautiful spaces that make up our church home.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <span className="section-tag">A Virtual Tour</span>
          <h2 className="section-title">Our Spaces</h2>
          <p className="section-sub">From our grand sanctuary to our intimate prayer chapel, every space at EEAR Church is designed to foster community, worship, and growth.</p>
          <div className="facilities-grid">
            {FACILITIES.map((f,i) => (
              <div key={i} className="facility-card" style={{"--card-bg":f.color,"--card-accent":f.accent}}>
                <div className="facility-img">
                  <span className="facility-icon">{f.icon}</span>
                  <div className="facility-overlay"><span>📸 Add photo here</span></div>
                </div>
                <div className="facility-body">
                  <div className="facility-header">
                    <h3>{f.name}</h3>
                    <span className="facility-cap">Cap: {f.capacity}</span>
                  </div>
                  <p>{f.desc}</p>
                </div>
                <div className="facility-accent-bar" style={{backgroundColor:f.accent}}></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section booking-section">
        <div className="container booking-inner">
          <div className="booking-text">
            <h2>Book a Space</h2>
            <p>Need to book one of our facilities for a church group, event, or special occasion? We'd love to host you.</p>
            <p>Contact our church office or send an inquiry through the contact form.</p>
          </div>
          <div className="booking-cta">
            <div className="booking-detail"><span>📞</span> +254 700 000 000</div>
            <div className="booking-detail"><span>✉️</span> bookings@eearchurch.org</div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────
const NAV_ITEMS = [
  {id:"home",label:"Home"},{id:"leadership",label:"Leadership"},{id:"gallery",label:"Gallery"},
  {id:"events",label:"Events"},{id:"facilities",label:"Facilities"},{id:"contact",label:"Contact"},
];

function Navbar({ currentPage, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => { navigate("home"); setMenuOpen(false); }}>
          <span className="logo-cross">✝</span>
          <span className="logo-text">EEAR <em>Church</em></span>
        </button>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {NAV_ITEMS.map(item => (
            <li key={item.id}>
              <button className={`nav-link ${currentPage === item.id ? "active" : ""}`} onClick={() => { navigate(item.id); setMenuOpen(false); }}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className="ham-line"></span>
          <span className="ham-line"></span>
          <span className="ham-line"></span>
        </button>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────
export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const navigate = (page) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <Home navigate={navigate} />;
      case "leadership": return <Leadership />;
      case "gallery": return <Gallery />;
      case "events": return <Events />;
      case "contact": return <Contact />;
      case "facilities": return <Facilities />;
      default: return <Home navigate={navigate} />;
    }
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        <Navbar currentPage={currentPage} navigate={navigate} />
        <main>{renderPage()}</main>
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-cross">✝</span>
              <div><p className="footer-name">EEAR Church</p><p className="footer-tagline">Faith · Hope · Love</p></div>
            </div>
            <div className="footer-links">
              {NAV_ITEMS.map(p => <button key={p.id} className="footer-link" onClick={() => navigate(p.id)}>{p.label}</button>)}
            </div>
            <p className="footer-copy">© {new Date().getFullYear()} EEAR Church. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
}
