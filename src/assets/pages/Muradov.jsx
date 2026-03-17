import { useState } from "react";

const spring = "cubic-bezier(0.34,1.56,0.64,1)";
const ease   = "cubic-bezier(0.4,0,0.2,1)";

const styles = `
  .card { transition: transform .4s ${spring}, box-shadow .4s ${ease}; }
  .card:hover { transform: translateY(-8px) scale(1.015); box-shadow: 0 24px 48px rgba(124,92,252,.18); }
  .card:active { transform: scale(.98); transition-duration:.1s; }

  .btn { transition: transform .3s ${spring}, box-shadow .3s ${ease}, border-color .2s, color .2s; }
  .btn:hover { transform: translateY(-2px) scale(1.04); box-shadow: 0 8px 20px rgba(124,92,252,.22); border-color:#7c5cfc!important; color:#7c5cfc!important; }
  .btn:active { transform: scale(.96); transition-duration:.1s; }

  .tool { transition: transform .35s ${spring}, box-shadow .35s ${ease}; }
  .tool:hover { transform: translateY(-7px) scale(1.12); box-shadow: 0 14px 30px rgba(0,0,0,.18); }
  .tool:active { transform: scale(.94); transition-duration:.1s; }

  .htag { transition: all .3s ${spring}; }
  .htag:hover { transform: translateY(-2px) scale(1.05); box-shadow: 0 6px 18px rgba(124,92,252,.22); }
  .htag:active { transform: scale(.96); }

  .snap { transition: transform .4s ${spring}, box-shadow .4s ${ease}; }
  .snap:hover { transform: translateY(-10px) scale(1.02); box-shadow: 0 28px 56px rgba(0,0,0,.2); }
  .snap:active { transform: scale(.98); }

  .social { transition: transform .3s ${spring}; display:inline-block; cursor:pointer; }
  .social:hover { transform: translateY(-4px) scale(1.25); }
  .social:hover svg { fill: #7c5cfc; }
  .social svg { transition: fill .2s; }

  .company { transition: color .25s, transform .3s ${spring}; display:inline-flex; align-items:center; gap:8px; }
  .company:hover { color:#7c5cfc!important; transform: scale(1.07); }

  .nav-link { transition: background .22s, color .18s, transform .25s ${spring}; text-decoration:none; }
  .nav-link:hover { transform: scale(1.05); }
  
  .nav-cta { transition: all .3s ${spring}; }
  .nav-cta:hover { transform: scale(1.05); border-color:#7c5cfc; color:#7c5cfc; box-shadow:0 6px 20px rgba(124,92,252,.22); }
  .nav-cta:active { transform: scale(.96); }

  .learn-btn { transition: all .35s ${spring}; }
  .learn-btn:hover { background:#fff!important; color:#111!important; transform:scale(1.05); }
  .learn-btn:active { transform: scale(.96); }

  @keyframes mq { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
  .mtrack { display:flex; gap:52px; width:max-content; animation:mq 24s linear infinite; align-items:center; }
  .mtrack:hover { animation-play-state:paused; }
`;

const LiIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Btn = ({ children, dark = false, className = "" }) => (
  <button className={`btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer
    ${dark ? "border border-white text-white learn-btn" : "border border-gray-300 text-gray-700 bg-white"}
    ${className}`}>
    {children}
  </button>
);

export default function Muradov() {
  const [activeTag, setActiveTag] = useState("UI/UX Design");

  return (
    <div className="bg-white min-h-screen font-sans">
      <style>{styles}</style>

      <nav className="flex items-center justify-between px-10 py-4 border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="text-xl font-extrabold text-gray-900">Your Logo<span className="text-purple-600">.</span></div>

        <div className="flex gap-1 bg-gray-100 border border-gray-200 rounded-full px-2 py-1.5">
          {["Home","Portfolio","About Me","Contact"].map(l => (
            <a key={l} href="#" onClick={e=>e.preventDefault()}
              className={`nav-link px-4 py-1.5 rounded-full text-sm font-medium
                ${l==="Home" ? "bg-white text-gray-900 font-bold shadow-sm" : "text-gray-500"}`}>
              {l}
            </a>
          ))}
        </div>

        <button className="nav-cta inline-flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-800 bg-white cursor-pointer">
          <LiIcon /> Get In Touch
        </button>
      </nav>

      <section className="text-center px-10 pt-14 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          {["Product Design","UI/UX Design","Web Design"].map(t => (
            <button key={t} onClick={()=>setActiveTag(t)}
              className={`htag px-5 py-2 rounded-full text-sm font-medium border cursor-pointer
                ${activeTag===t ? "bg-white border-purple-500 text-purple-600 shadow-sm" : "bg-gray-50 border-gray-200 text-gray-500"}`}>
              {t}
            </button>
          ))}
        </div>

        <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900 max-w-3xl mx-auto mb-4">
          <span className="text-gray-300">Hello!</span> Your Name, UI-UX Product Designer, Based in Dubai
        </h1>

        <p className="text-base text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
          8+ Years of Experience <span className="text-purple-500 font-medium">Designing Stunning Products</span> and Transforming Ideas into Reality"
        </p>

        <Btn><LiIcon /> Contact Me</Btn>
      </section>

      <section className="px-7 pb-20">

        <div className="grid gap-3 mb-3" style={{gridTemplateColumns:"1fr 1.5fr 1fr"}}>

          <div className="card cursor-pointer rounded-2xl border border-gray-100 bg-purple-50 h-72 p-2">
            <div className="bg-white rounded-xl p-3 h-full text-xs">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm">Home</span>
                <div className="w-5 h-5 rounded-full bg-gray-200"/>
              </div>
              <div className="bg-purple-100 rounded-lg px-2 py-1.5 mb-2 flex justify-between">
                <div>
                  <div className="text-purple-600 font-bold">New Collaboration 🎉</div>
                  <div className="text-gray-400">You have new collaboration requests</div>
                </div>
                <span className="text-gray-300">×</span>
              </div>
              <div className="grid grid-cols-2 gap-1 mb-2">
                {["Services","Clients"].map(t=>(
                  <div key={t} className="bg-gray-50 border border-gray-100 rounded-lg p-1.5">
                    <div className="w-3 h-3 bg-purple-100 rounded mb-1"/>
                    <div className="font-semibold text-gray-700">{t}</div>
                    <div className="text-gray-400">Explore and manage</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 mb-2">
                <div className="w-5 h-5 rounded-full bg-gray-300 shrink-0"/>
                <div>
                  <div className="font-semibold text-gray-700">Diana J. Gharib</div>
                  <div className="text-gray-400">hyoetox.diana@arb</div>
                </div>
              </div>
              <div className="w-full bg-purple-600 text-white text-center rounded-lg py-1 font-bold">Copy My Link</div>
              <div className="mt-2 pt-2 border-t border-gray-100">
                <div className="text-gray-400">Total Users</div>
                <div className="font-extrabold text-xl text-gray-900">2,000</div>
                <div className="text-green-500 font-semibold">↑ 100%</div>
                <div className="text-purple-500 mt-0.5">View reports</div>
              </div>
            </div>
          </div>

          <div className="card cursor-pointer rounded-2xl border border-gray-100 bg-white h-72">
            <div className="p-4 h-full text-xs">
              <div className="flex gap-3 text-gray-400 mb-2">
                <span>Overview</span><span className="text-purple-600 font-bold">Budget</span>
                <span>Spending</span><span>Rewards</span>
              </div>
              <div className="font-bold text-sm text-gray-900 mb-2">Your cards</div>
              <div className="relative h-16 mb-3">
                <div className="absolute left-5 top-1 right-0 h-14 rounded-xl p-2" style={{background:"linear-gradient(135deg,#b9a9ff,#8b5cf6)"}}>
                  <span className="text-white opacity-70">Visa ····</span>
                </div>
                <div className="absolute left-0 top-0 h-14 rounded-xl p-2" style={{width:"78%",background:"linear-gradient(135deg,#6c47ff,#4f35c2)"}}>
                  <div className="text-white opacity-70">MasterCard ····</div>
                  <div className="text-white font-extrabold text-base mt-1">$15,000</div>
                </div>
              </div>
              <div className="flex justify-between mb-1.5">
                <span className="font-bold text-gray-700">Receipts</span>
                <span className="text-purple-500 font-semibold">+ Add</span>
              </div>
              {[["Spotify","Music","$9.19"],["A Coffee","Food","$4.50"],["Russo Adria","Travel","$1.20"]].map(([n,c,a])=>(
                <div key={n} className="flex justify-between py-1 border-b border-gray-50">
                  <div><div className="font-semibold text-gray-700">{n}</div><div className="text-gray-400">{c}</div></div>
                  <div className="font-bold">{a}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card cursor-pointer rounded-2xl border border-gray-100 bg-purple-50 h-72 p-2">
            <div className="bg-white rounded-xl p-5 h-full flex flex-col items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-3">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div className="font-extrabold text-xs text-gray-900 text-center mb-2">Simple Client Collaboration</div>
              <div className="text-xs text-gray-400 text-center leading-relaxed mb-4">Provide your clients with a smooth and professional booking experience.</div>
              <button className="w-full bg-purple-600 text-white rounded-xl py-2 text-xs font-bold mb-2">Login</button>
              <div className="text-xs text-purple-500">I'm new, sign me up</div>
            </div>
          </div>
        </div>

        <div className="grid gap-3" style={{gridTemplateColumns:"0.85fr 1fr 0.9fr 1.2fr"}}>

          <div className="card cursor-pointer rounded-2xl border border-gray-100 bg-gray-50" style={{height:288}}>
            <div className="p-4 h-full">
              <div className="flex gap-1.5 mb-3">
                {["#ff5f57","#febc2e","#28c840"].map(c=><div key={c} className="w-2.5 h-2.5 rounded-full" style={{background:c}}/>)}
              </div>
              <span className="bg-purple-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg inline-block mb-3">Try It For Free!</span>
              <div className="font-black text-2xl text-gray-900 leading-tight mb-2">Content</div>
              <div className="text-xs text-gray-400 leading-relaxed mb-4">Do what you do best—creating.<br/>We handle the collaboration.</div>
              <div className="border-l-2 border-purple-500 pl-2 text-xs text-gray-300">collaboration</div>
            </div>
          </div>

          <div className="card cursor-pointer rounded-2xl border border-gray-100 bg-white overflow-hidden" style={{height:288}}>
            <div className="p-3 h-full text-xs overflow-hidden">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-400">← Olivia Rhye</span>
                <span className="ml-auto bg-green-100 text-green-700 px-2 py-0.5 rounded-md font-bold">✓ Accepted</span>
              </div>
              <div className="font-extrabold text-sm text-gray-900 mb-1.5">Proposal Accepted! 🎉</div>
              <div className="text-gray-500 leading-relaxed mb-2">Congratulations! The client has accepted your proposal.</div>
              <div className="font-bold text-gray-700 mb-1">What's Next?</div>
              <div className="text-gray-400 mb-3 leading-relaxed">You can now reach out to the client to start planning.</div>
              <div className="bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-1.5 flex justify-between mb-2">
                <span className="text-gray-500">client.email@email.com</span>
                <span className="text-purple-500">⧉</span>
              </div>
              <button className="w-full bg-purple-600 text-white rounded-lg py-1.5 font-bold">Send Email ✉</button>
            </div>
          </div>

          {/* Coffee dark */}
          <div className="card cursor-pointer rounded-2xl" style={{height:288,background:"#111827"}}>
            <div className="p-4 h-full text-xs">
              <div className="flex justify-between items-center mb-1.5">
                <span className="font-extrabold text-sm" style={{color:"#c8f04d"}}>LuxBrew</span>
                <span className="px-2 py-0.5 rounded-md font-semibold" style={{color:"#4ade80",background:"rgba(74,222,128,.15)"}}>● Active</span>
              </div>
              <div className="mb-2" style={{color:"#9ca3af"}}>Machine Details</div>
              <div className="mb-3 underline" style={{color:"#7c5cfc"}}>View details</div>
              <div className="grid grid-cols-2 gap-2 mb-2">
                {[["54.5%","Coffee Beans"],["12%","Coffee level"]].map(([v,l])=>(
                  <div key={l} className="rounded-xl p-2" style={{background:"#1f2937"}}>
                    <div className="font-extrabold text-lg text-white">{v}</div>
                    <div style={{color:"#9ca3af"}}>{l}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl p-2 mb-3" style={{background:"#1f2937"}}>
                <div className="mb-1" style={{color:"#9ca3af"}}>Premium Coffee Beans</div>
                <div style={{color:"#6b7280"}}>Rich and dark blend from finest coffee beans</div>
              </div>
              <button className="w-full rounded-full py-2 font-extrabold" style={{background:"#c8f04d",color:"#111"}}>Brew Now ▶</button>
            </div>
          </div>

          {/* Fashion */}
          <div className="card cursor-pointer rounded-2xl border overflow-hidden flex flex-col" style={{height:288,background:"#f5f0eb",borderColor:"#e8dfd4"}}>
            <div className="text-xs text-gray-400 px-3 pt-2 pb-1 flex gap-2 items-center">
              <span>Women ∨</span><span>Accessories</span>
              <span className="ml-auto font-extrabold text-sm" style={{color:"#92400e"}}>MOUS</span>
            </div>
            <div className="flex-1 flex items-center justify-center px-4" style={{background:"linear-gradient(150deg,#c9a96e,#6b3a1f)"}}>
              <div className="text-white font-black text-xl leading-tight text-center tracking-tight">SUMMERTIME<br/>ELEGANCE</div>
            </div>
            <div className="bg-white px-3 py-2.5 border-t" style={{borderColor:"#ede8e0"}}>
              <div className="font-extrabold text-xs text-gray-900">Exclusive Collection</div>
              <div className="text-xs text-gray-400 mt-0.5">Shop now and enjoy 30% off our stunning styles!</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPANIES ── */}
      <section className="border-t border-gray-100 py-16 text-center px-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 mb-2">Companies I've Worked With</h2>
        <p className="text-sm text-gray-400 mb-12">Helping leading companies innovate and succeed through impactful design solutions</p>
        <div className="overflow-hidden w-full">
          <div className="mtrack">
            {[...Array(2)].flatMap((_,i) =>
              [{name:"WealthLink"},{name:"FinRise",icon:"⬡"},{name:"WealthLink"},
               {name:"VaultPay"},{name:"ClearCoin",icon:"◎"},{name:"MoneyMesh"},{name:"VaultPay"}]
              .map((c,j) => (
                <div key={`${i}-${j}`} className="company text-gray-300 font-bold text-lg whitespace-nowrap">
                  {c.icon && <span className="text-base">{c.icon}</span>}{c.name}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── TURNING DATA INTO DESIGN ── */}
      <section className="px-10 py-20 border-t border-gray-100">
        <div className="max-w-5xl mx-auto flex items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 mb-4">
              Turning Data into <span className="text-purple-500">Design</span>
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-sm">
              My approach to product design revolves around data-driven insights, ensuring every decision is backed by real user needs and behavior.
            </p>
            <Btn><LiIcon /> Contact Me</Btn>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="bg-white border border-gray-200 rounded-3xl w-64 overflow-hidden" style={{boxShadow:"0 20px 60px rgba(0,0,0,.10)"}}>
              <div className="flex justify-between px-5 pt-4 pb-2 text-xs text-gray-500 font-semibold">
                <span>9:41</span><span>🔋</span>
              </div>
              <div className="px-5 pb-1 text-gray-400 text-base">←</div>
              <div className="px-5 pb-6">
                <div className="font-extrabold text-base text-gray-900 mb-1">Insights & Analytics</div>
                <div className="text-xs text-gray-400 leading-relaxed mb-5">Track your performance and engagement metrics to optimize your strategy.</div>
                <div className="border border-gray-100 rounded-2xl p-4 mb-3">
                  <div className="text-xs text-gray-500 mb-1 font-medium">Total Earnings</div>
                  <div className="font-extrabold text-2xl text-gray-900 mb-1">AED 33,500.00</div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-green-500 font-semibold">↑ 100% vs last month</span>
                    <svg width="50" height="24" viewBox="0 0 50 24">
                      <polyline points="0,20 10,14 20,16 30,8 40,10 50,4" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="border border-gray-100 rounded-2xl p-4">
                  <div className="text-xs text-gray-500 mb-1 font-medium">Link Views</div>
                  <div className="flex items-center justify-between">
                    <div className="font-extrabold text-xl text-gray-900">2,000</div>
                    <span className="bg-green-100 text-green-600 text-xs font-bold px-2 py-0.5 rounded-full">+ 100%</span>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-3 font-medium">Total Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PASSION FOR DESIGN (dark) ── */}
      <section className="py-24 px-10" style={{background:"#0f1117"}}>
        <div className="max-w-5xl mx-auto flex items-center gap-16">
          <div className="flex-1 flex justify-center items-center relative">
            <div className="absolute opacity-40" style={{top:-20,left:20}}>
              <svg width="80" height="80" viewBox="0 0 80 80"><polygon points="40,5 75,25 75,55 40,75 5,55 5,25" fill="none" stroke="#888" strokeWidth="1.5"/></svg>
            </div>
            <div className="absolute opacity-25" style={{bottom:-10,right:10}}>
              <svg width="60" height="60" viewBox="0 0 60 60"><polygon points="30,4 56,20 56,44 30,56 4,44 4,20" fill="none" stroke="#888" strokeWidth="1.5"/></svg>
            </div>
            <div className="relative z-10">
              <div className="w-52 h-52 rounded-full overflow-hidden border-4 border-gray-600 flex items-end justify-center" style={{background:"linear-gradient(180deg,#555,#333)"}}>
                <div className="w-24 h-32 bg-gray-400 rounded-t-full opacity-50"/>
              </div>
              <div className="absolute bottom-3 right-3 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/>
                </svg>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">A Passion for Design<br/>and Innovation</h2>
            <p className="text-sm text-gray-400 leading-relaxed mb-8">
              With over 8 years of experience, I've had the opportunity to lead and scale multiple platforms, transforming innovative ideas into fully operational products. From working with a YC-backed startup to developing platforms that have generated $20 million in revenue and attracted over 10,000 users.
            </p>
            <button className="learn-btn border border-white text-white rounded-full px-8 py-3 text-sm font-semibold cursor-pointer">Learn More</button>
          </div>
        </div>
      </section>

      {/* ── PORTFOLIO CARDS ── */}
      <section className="py-20 px-10 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">Portfolio</h2>
          <p className="text-sm text-gray-400">Check out what we've been working on lately</p>
        </div>
        <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {[1,2].map(i=>(
            <div key={i} className="card cursor-pointer rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm">
              <div className="h-60 flex items-center justify-center relative" style={{background:"#f0eeeb"}}>
                {[{r:"-rotate-6",t:"translate-x-5"},{r:"rotate-6",t:"-translate-x-5"}].map((p,j)=>(
                  <div key={j} className={`w-28 h-52 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 transform ${p.r} ${p.t} absolute`}>
                    <div className="p-3 h-full text-xs">
                      <div className="font-bold text-gray-800 mb-1" style={{fontSize:8}}>Home</div>
                      <div className="bg-purple-100 rounded-lg p-1.5 mb-1.5">
                        <div className="text-purple-600 font-bold" style={{fontSize:7}}>New Collab 🎉</div>
                      </div>
                      <div className="w-full bg-purple-600 rounded-lg py-1 text-center text-white font-bold mt-2" style={{fontSize:7}}>Copy My Link</div>
                      <div className="mt-2 border-t border-gray-100 pt-1">
                        <div className="font-extrabold text-gray-900 text-base">2,000</div>
                        <div className="text-green-500 font-bold" style={{fontSize:7}}>↑ 100%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-5">
                <div className="text-sm font-extrabold text-gray-900 mb-2">KASO – <span className="text-purple-500">YC Combinator Platform</span></div>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">Kaso YC (formerly ElKaso) is an online B2B platform that facilitates order processing and communication between restaurants and suppliers.</p>
                <div className="flex items-center gap-2 flex-wrap">
                  {["KASO","Foodtech"].map(t=><span key={t} className="border border-gray-200 text-gray-500 text-xs px-3 py-1 rounded-full font-medium">{t}</span>)}
                  <span className="border border-gray-200 text-gray-500 text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1"><span className="text-orange-500">▲</span> YC Combinator</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center"><Btn>View All</Btn></div>
      </section>

      {/* ── TOOLBOX ── */}
      <section className="py-20 px-10" style={{background:"#f7f7f5"}}>
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">Design & Development <span className="text-gray-400">Toolbox</span></h2>
          <p className="text-sm text-gray-400">A comprehensive suite of tools that I use to design, prototype, and bring ideas to life</p>
        </div>
        <div className="flex justify-center gap-4 mb-4 flex-wrap">
          {[
            {l:"F",  bg:"linear-gradient(135deg,#f24e1e,#a259ff,#1abcfe,#0acf83)"},
            {l:"▽",  bg:"linear-gradient(135deg,#ff6b6b,#ee5a24)"},
            {l:"W",  bg:"#146EF5"},
            {l:"◁",  bg:"#0066FF"},
            {l:"S",  bg:"#96BF48"},
            {l:"N",  bg:"#fff", border:true, dark:true},
            {l:"A",  bg:"linear-gradient(135deg,#4285F4,#EA4335,#FBBC05,#34A853)"},
          ].map((t,i)=>(
            <div key={i} className="tool w-20 h-20 rounded-2xl flex items-center justify-center shadow-sm cursor-pointer border border-gray-200" style={{background:t.bg}}>
              <span className="font-extrabold text-lg" style={{color:t.dark?"#111":"#fff"}}>{t.l}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4 flex-wrap">
          {[{l:"Ae",bg:"#00005B",c:"#7B9FFF"},{l:"Ai",bg:"#FF7C00",c:"#fff"},{l:"Ps",bg:"#001D34",c:"#31A8FF"},{l:"Xd",bg:"#470137",c:"#FF61F6"}].map(t=>(
            <div key={t.l} className="tool w-20 h-20 rounded-2xl flex items-center justify-center shadow-sm cursor-pointer" style={{background:t.bg}}>
              <span className="font-extrabold text-xl" style={{color:t.c}}>{t.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SNAPSHOTS ── */}
      <section className="py-20 px-10 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-3">A Handpicked <span className="text-gray-400">Snapshots</span></h2>
          <p className="text-sm text-gray-400">Curated selection of design highlights</p>
        </div>
        <div className="grid grid-cols-3 gap-5 max-w-4xl mx-auto">
          {["linear-gradient(135deg,#2c3e50,#4a4a6a)","#f5f0f0","#eef2ee"].map((bg,i)=>(
            <div key={i} className="snap rounded-2xl overflow-hidden h-64 relative cursor-pointer shadow-sm">
              <div className="absolute inset-0" style={{background:bg}}/>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-52 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200" style={{rotate:`${(i-1)*-4}deg`}}>
                  <div className="p-3 h-full text-xs">
                    <div className="font-bold text-gray-900 mb-1" style={{fontSize:9}}>Home</div>
                    <div className="bg-purple-100 rounded-lg p-1.5 mb-1.5">
                      <div className="text-purple-600 font-bold" style={{fontSize:7}}>New Collab 🎉</div>
                    </div>
                    <div className="w-full bg-purple-600 rounded-lg py-1 text-center text-white font-bold mt-2" style={{fontSize:7}}>Copy My Link</div>
                    <div className="mt-2 border-t border-gray-100 pt-1">
                      <div className="font-extrabold text-gray-900 text-base">2,000</div>
                      <div className="text-green-500 font-bold" style={{fontSize:7}}>↑ 100%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <section className="py-20 px-10 text-center" style={{background:"#f7f7f5"}}>
        <div className="mb-3 text-lg font-bold">Your <span className="text-purple-500">Logo.</span></div>
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mb-5">Let's Stay Connected</h2>
        <p className="text-sm text-gray-400 max-w-lg mx-auto leading-relaxed mb-8">
          Interested in discussing design, sharing ideas, or exploring innovations in product design? Feel free to reach out—let's keep the conversation going.
        </p>
        <Btn><LiIcon /> Contact Me</Btn>

        <div className="flex items-center justify-between mt-16 pt-6 border-t border-gray-200 max-w-5xl mx-auto">
          <p className="text-xs text-gray-400">© 2024 Gridbox. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {[
              "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z",
              "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
              "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
            ].map((path,i)=>(
              <span key={i} className="social">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#9ca3af"><path d={path}/></svg>
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}