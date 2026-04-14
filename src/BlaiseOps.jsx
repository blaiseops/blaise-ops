import { useState, useEffect, useRef } from "react";

// Place your logo at /public/logo.png in your project
const LOGO_SRC = "/logo.png";

const ORANGE = "#F97316";
const ORANGE_HOVER = "#FB923C";
const NAVY = "#1B3A6B";
const NAVY_LIGHT = "#1E4080";

const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
};

const PAINS = [
  { icon: "📊", title: "Spreadsheet Overload", body: "Data scattered across ten tabs. No one knows which version is right." },
  { icon: "🔁", title: "Manual Everything", body: "Your team is copying, pasting, and re-entering data. All day. Every day." },
  { icon: "📵", title: "Missed Follow-Ups", body: "Leads fall through the cracks. No reminders. No tracking. No system." },
  { icon: "🗂️", title: "Disorganized Records", body: "Customer info lives in emails, texts, and someone's memory." },
  { icon: "⏳", title: "Wasted Hours", body: "You're spending hours on admin work that shouldn't exist." },
  { icon: "📉", title: "Can't Scale", body: "The process that worked at 5 clients is breaking at 25." },
];

const PORTFOLIO = [
  {
    label: "Construction",
    title: "Lead & Job Tracker",
    problem: "Leads scattered across spreadsheets and sticky notes",
    solution: "Custom CRM dashboard with pipeline stages, follow-up reminders, and job status at a glance",
    color: "#0E2244", accent: "#4A90D9",
    mockItems: ["New Lead — Riverside Demo", "Site Visit Booked — April 14", "Quote Sent — $42,800", "Won — Langley Office"],
  },
  {
    label: "Logistics",
    title: "Package Tracking System",
    problem: "Manual logging, lost parcels, and zero customer visibility",
    solution: "Barcode scan-based intake with instant lookup, status updates, and automatic customer notifications",
    color: "#0E2A1A", accent: "#34D399",
    mockItems: ["PKG-00412 · Arrived", "PKG-00411 · Out for Delivery", "PKG-00409 · Collected", "PKG-00408 · Exception"],
  },
  {
    label: "Field Services",
    title: "Mileage & Expense App",
    problem: "Techs manually tracking mileage on paper — or not at all",
    solution: "Mobile-friendly logging app with auto-calculated reimbursements and export-ready reports",
    color: "#2A1500", accent: "#F97316",
    mockItems: ["Apr 14 · 87 km · $48.72", "Apr 13 · 143 km · $80.08", "Apr 11 · 62 km · $34.72", "Apr 10 · 99 km · $55.44"],
  },
];

const STEPS = [
  { num: "01", title: "Tell us what's broken", body: "Submit the form below. Describe the manual work, the chaos, the thing that drives you nuts every single day." },
  { num: "02", title: "We design your system", body: "We map out exactly what to build and show you the plan before a single line of code is written." },
  { num: "03", title: "Run your business smoother", body: "Your custom tool is built, handed off, and yours. No ongoing tech headaches — it just works." },
];

export default function BlaiseOps() {
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [form, setForm] = useState({ name: "", business: "", email: "", problem: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: "smooth" });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.business.trim()) e.business = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.problem.trim()) e.problem = "Tell us what's slowing you down";
    return e;
  };

  const handleSubmit = async () => {
  const e = validate();
  if (Object.keys(e).length) { setErrors(e); return; }
  await fetch("https://formspree.io/f/xwvapyzk", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  setSubmitted(true);
};

  const LogoMark = ({ height = 36, inverted = true }) => (
    logoError ? (
      <span style={{ fontSize: 20, color: "#F1F5F9", letterSpacing: "-0.01em", fontFamily: "'Playfair Display',serif", fontWeight: 800 }}>
        BLAISE <span style={{ color: ORANGE }}>OPS</span>
      </span>
    ) : (
      <img
        src={LOGO_SRC}
        alt="Blaise Ops"
        height={height}
        onError={() => setLogoError(true)}
        style={{ height, width: "auto", objectFit: "contain", filter: "none" }}
      />
    )
  );

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif", background: "#080C15", color: "#F1F5F9", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Outfit:wght@300;400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        .display{font-family:'Playfair Display',serif;}
        .orange{color:${ORANGE};}
        .btn-primary{background:${ORANGE};color:#fff;font-weight:600;font-family:'Outfit',sans-serif;border:none;cursor:pointer;letter-spacing:.02em;transition:background .2s,transform .15s;}
        .btn-primary:hover{background:${ORANGE_HOVER};transform:translateY(-1px);}
        .btn-primary:active{transform:translateY(0);}
        .btn-outline{background:transparent;color:${ORANGE};font-weight:600;font-family:'Outfit',sans-serif;border:1.5px solid ${ORANGE};cursor:pointer;letter-spacing:.02em;transition:background .2s,color .2s,transform .15s;}
        .btn-outline:hover{background:${ORANGE};color:#fff;transform:translateY(-1px);}
        .card{background:#0F1928;border:1px solid rgba(255,255,255,.07);border-radius:12px;transition:border-color .2s,transform .2s;}
        .card:hover{border-color:rgba(249,115,22,.3);transform:translateY(-3px);}
        .input-field{width:100%;background:#0F1928;border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:12px 16px;color:#F1F5F9;font-family:'Outfit',sans-serif;font-size:15px;outline:none;transition:border-color .2s;}
        .input-field:focus{border-color:${ORANGE};}
        .input-field::placeholder{color:rgba(241,245,249,.3);}
        .error-text{color:#F87171;font-size:13px;margin-top:4px;}
        .nav-link{color:rgba(241,245,249,.6);text-decoration:none;font-size:14px;font-weight:500;transition:color .2s;}
        .nav-link:hover{color:#F1F5F9;}
        .divider{width:48px;height:3px;background:${ORANGE};border-radius:2px;}
        @keyframes fadeInUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
        @keyframes fadeInDown{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}
        @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
        @media(max-width:768px){
          .hide-mobile{display:none!important;}
          .hero-h1{font-size:38px!important;line-height:1.15!important;}
          .section-title{font-size:32px!important;}
          .grid-3{grid-template-columns:1fr!important;}
          .grid-2{grid-template-columns:1fr!important;}
          .section-pad{padding:64px 20px!important;}
          .port-grid{grid-template-columns:1fr!important;}
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:100,
        background:scrolled?"rgba(8,12,21,0.96)":"transparent",
        backdropFilter:scrolled?"blur(14px)":"none",
        borderBottom:scrolled?"1px solid rgba(255,255,255,.06)":"none",
        transition:"all .3s ease",
        padding:"0 max(24px, calc((100vw - 1100px)/2))",
        display:"flex",alignItems:"center",justifyContent:"space-between",
        height:68,
      }}>
        <LogoMark height={36} />
        <div style={{display:"flex",gap:32,alignItems:"center"}} className="hide-mobile">
          <a href="#work" className="nav-link">Work</a>
          <a href="#process" className="nav-link">Process</a>
          <a href="#contact" className="nav-link">Contact</a>
          <button className="btn-primary" onClick={scrollToForm} style={{padding:"9px 22px",borderRadius:8,fontSize:14}}>
            Get Started
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={{padding:"160px max(24px, calc((100vw - 1100px)/2)) 120px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-200,right:-200,width:700,height:700,background:`radial-gradient(circle, ${NAVY}66 0%, transparent 65%)`,pointerEvents:"none"}} />
        <div style={{position:"absolute",bottom:-100,left:-100,width:500,height:500,background:"radial-gradient(circle, rgba(249,115,22,0.06) 0%, transparent 65%)",pointerEvents:"none"}} />

        <div style={{display:"grid",gridTemplateColumns:"1fr auto",gap:60,alignItems:"center",position:"relative",zIndex:1}} className="grid-2">
          <div>
            <div style={{
              display:"inline-flex",alignItems:"center",gap:8,background:"rgba(249,115,22,.1)",
              border:"1px solid rgba(249,115,22,.25)",borderRadius:100,
              padding:"5px 14px",marginBottom:28,animation:"fadeInDown .6s ease forwards",
            }}>
              <span style={{width:6,height:6,borderRadius:"50%",background:ORANGE}} />
              <span style={{fontSize:13,color:ORANGE,fontWeight:500}}>Operations & Automation for Small Business</span>
            </div>

            <h1 className="display hero-h1" style={{
              fontSize:62,lineHeight:1.1,fontWeight:800,
              letterSpacing:"-0.02em",marginBottom:24,
              animation:"fadeInUp .7s ease .1s both",
            }}>
              Your business runs on{" "}
              <span style={{position:"relative",display:"inline-block"}}>
                <span className="orange">chaos.</span>
                <svg style={{position:"absolute",bottom:-4,left:0,width:"100%",height:6}} viewBox="0 0 200 6">
                  <path d="M0,3 Q50,0 100,3 Q150,6 200,3" stroke={ORANGE} strokeWidth="2" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
              <br />We fix that.
            </h1>

            <p style={{fontSize:19,lineHeight:1.65,color:"rgba(241,245,249,.6)",maxWidth:560,marginBottom:40,fontWeight:300,animation:"fadeInUp .7s ease .2s both"}}>
              Blaise Ops builds custom webapps and automation systems tailored to your workflow — so you can stop fighting your own processes and start running your business.
            </p>

            <div style={{display:"flex",gap:14,flexWrap:"wrap",animation:"fadeInUp .7s ease .3s both"}}>
              <button className="btn-primary" onClick={scrollToForm} style={{padding:"15px 32px",borderRadius:10,fontSize:16}}>
                Fix My Workflow →
              </button>
              <a href="#work">
                <button className="btn-outline" style={{padding:"15px 28px",borderRadius:10,fontSize:16}}>See Our Work</button>
              </a>
            </div>

            <div style={{display:"flex",gap:32,marginTop:52,flexWrap:"wrap",animation:"fadeInUp .7s ease .4s both"}}>
              {["Built for trades & construction","No tech knowledge needed","Deployed fast"].map(t => (
                <div key={t} style={{display:"flex",alignItems:"center",gap:8}}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="8" fill="rgba(249,115,22,.15)"/>
                    <path d="M5 8l2 2 4-4" stroke={ORANGE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{fontSize:14,color:"rgba(241,245,249,.5)"}}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hide-mobile" style={{animation:"fadeInUp .8s ease .3s both"}}>
  <img src="/logo.png" alt="Blaise Ops" style={{height:220, width:"auto", objectFit:"contain"}} />
</div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section style={{padding:"96px max(24px, calc((100vw - 1100px)/2))",background:"#0C1422"}} className="section-pad">
        <Reveal>
          <div style={{marginBottom:52}}>
            <div className="divider" style={{marginBottom:20}} />
            <h2 className="display section-title" style={{fontSize:44,fontWeight:800,letterSpacing:"-0.02em",marginBottom:16}}>Sound familiar?</h2>
            <p style={{fontSize:17,color:"rgba(241,245,249,.5)",maxWidth:480,fontWeight:300}}>
              These are the problems we hear every week from business owners just like you.
            </p>
          </div>
        </Reveal>
        <div className="grid-3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
          {PAINS.map((p,i) => (
            <Reveal key={p.title} delay={i*80}>
              <div className="card" style={{padding:"28px 24px"}}>
                <div style={{fontSize:28,marginBottom:12}}>{p.icon}</div>
                <h3 style={{fontSize:16,fontWeight:600,marginBottom:8}}>{p.title}</h3>
                <p style={{fontSize:14,color:"rgba(241,245,249,.5)",lineHeight:1.6,fontWeight:300}}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SOLUTION */}
      <section style={{padding:"96px max(24px, calc((100vw - 1100px)/2))"}} className="section-pad">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}} className="grid-2">
          <Reveal>
            <div>
              <div className="divider" style={{marginBottom:20}} />
              <h2 className="display section-title" style={{fontSize:44,fontWeight:800,letterSpacing:"-0.02em",marginBottom:24}}>
                We build the system<br />your business actually needs.
              </h2>
              <p style={{fontSize:16,color:"rgba(241,245,249,.55)",lineHeight:1.75,marginBottom:20,fontWeight:300}}>
                Not a generic app. Not a subscription you'll never use. A custom-built tool designed around your exact workflow — the way your team already thinks.
              </p>
              <p style={{fontSize:16,color:"rgba(241,245,249,.55)",lineHeight:1.75,marginBottom:32,fontWeight:300}}>
                You don't need to be technical. You just need to know what's broken. We handle the rest.
              </p>
              <button className="btn-primary" onClick={scrollToForm} style={{padding:"13px 28px",borderRadius:10,fontSize:15}}>
                Let's Talk →
              </button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              {[
                {title:"Custom to your workflow",body:"We study how your team actually works, then build around it."},
                {title:"Simple, not software-y",body:"Your staff can use it on day one. No training binders."},
                {title:"Built to grow with you",body:"Start with one problem. Add more as your business scales."},
              ].map((item,i) => (
                <div key={item.title} style={{
                  display:"flex",gap:16,alignItems:"flex-start",
                  padding:"20px 22px",background:"#0F1928",
                  border:"1px solid rgba(255,255,255,.07)",borderRadius:12,
                }}>
                  <div style={{
                    minWidth:32,height:32,borderRadius:"50%",
                    background:"rgba(249,115,22,.1)",border:`1px solid rgba(249,115,22,.25)`,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:13,fontWeight:600,color:ORANGE,
                  }}>
                    {String(i+1).padStart(2,"0")}
                  </div>
                  <div>
                    <p style={{fontWeight:600,fontSize:15,marginBottom:4}}>{item.title}</p>
                    <p style={{fontSize:14,color:"rgba(241,245,249,.5)",fontWeight:300}}>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="work" style={{padding:"96px max(24px, calc((100vw - 1100px)/2))",background:"#0C1422"}} className="section-pad">
        <Reveal>
          <div style={{marginBottom:52}}>
            <div className="divider" style={{marginBottom:20}} />
            <h2 className="display section-title" style={{fontSize:44,fontWeight:800,letterSpacing:"-0.02em",marginBottom:16}}>Systems we've built.</h2>
            <p style={{fontSize:17,color:"rgba(241,245,249,.5)",maxWidth:480,fontWeight:300}}>
              Real tools for real businesses. Each one started with a conversation about what was broken.
            </p>
          </div>
        </Reveal>
        <div style={{display:"flex",flexDirection:"column",gap:28}}>
          {PORTFOLIO.map((p,i) => (
            <Reveal key={p.title} delay={i*100}>
              <div className="card" style={{padding:0,overflow:"hidden"}}>
                <div className="port-grid" style={{display:"grid",gridTemplateColumns:"1fr 1.2fr"}}>
                  <div style={{background:p.color,padding:"32px 28px",minHeight:240,display:"flex",flexDirection:"column",gap:10}}>
                    <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}>
                      {[0,1,2].map(d=><div key={d} style={{width:10,height:10,borderRadius:"50%",background:"rgba(255,255,255,.15)"}}/>)}
                    </div>
                    {p.mockItems.map(item=>(
                      <div key={item} style={{background:"rgba(0,0,0,.25)",borderRadius:8,padding:"9px 14px",fontSize:13,color:"rgba(255,255,255,.75)",display:"flex",alignItems:"center",gap:10}}>
                        <div style={{width:7,height:7,borderRadius:"50%",background:p.accent,flexShrink:0}}/>
                        {item}
                      </div>
                    ))}
                  </div>
                  <div style={{padding:"36px 32px"}}>
                    <div style={{display:"inline-block",background:"rgba(249,115,22,.1)",border:"1px solid rgba(249,115,22,.2)",borderRadius:100,padding:"3px 12px",fontSize:12,color:ORANGE,fontWeight:500,marginBottom:16}}>
                      {p.label}
                    </div>
                    <h3 className="display" style={{fontSize:24,fontWeight:700,marginBottom:24,lineHeight:1.2}}>{p.title}</h3>
                    <div style={{marginBottom:16}}>
                      <p style={{fontSize:12,fontWeight:600,color:"#F87171",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Problem</p>
                      <p style={{fontSize:14,color:"rgba(241,245,249,.6)",lineHeight:1.6,fontWeight:300}}>{p.problem}</p>
                    </div>
                    <div>
                      <p style={{fontSize:12,fontWeight:600,color:"#4ADE80",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>Solution</p>
                      <p style={{fontSize:14,color:"rgba(241,245,249,.6)",lineHeight:1.6,fontWeight:300}}>{p.solution}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="process" style={{padding:"96px max(24px, calc((100vw - 1100px)/2))"}} className="section-pad">
        <Reveal>
          <div style={{marginBottom:64,textAlign:"center"}}>
            <div className="divider" style={{margin:"0 auto 20px"}} />
            <h2 className="display section-title" style={{fontSize:44,fontWeight:800,letterSpacing:"-0.02em",marginBottom:16}}>How it works.</h2>
            <p style={{fontSize:17,color:"rgba(241,245,249,.5)",fontWeight:300}}>Three steps. No confusion. No tech-speak.</p>
          </div>
        </Reveal>
        <div className="grid-3" style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2,position:"relative"}}>
          {STEPS.map((step,i) => (
            <Reveal key={step.num} delay={i*120}>
              <div style={{padding:"40px 32px",textAlign:"center",position:"relative",borderRight:i<2?"1px solid rgba(255,255,255,.07)":"none"}}>
                <div style={{fontSize:52,fontWeight:800,color:"rgba(249,115,22,.1)",fontFamily:"'Playfair Display',serif",marginBottom:16,lineHeight:1,letterSpacing:"-0.02em"}}>
                  {step.num}
                </div>
                <h3 style={{fontSize:18,fontWeight:600,marginBottom:12}}>{step.title}</h3>
                <p style={{fontSize:14,color:"rgba(241,245,249,.5)",lineHeight:1.7,fontWeight:300}}>{step.body}</p>
                {i<2&&(
                  <div className="hide-mobile" style={{position:"absolute",right:-12,top:"50%",transform:"translateY(-50%)",width:24,height:24,borderRadius:"50%",background:"#080C15",border:`1px solid rgba(249,115,22,.3)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:ORANGE,zIndex:2}}>→</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CREDIBILITY */}
      <section style={{padding:"80px max(24px, calc((100vw - 1100px)/2))",background:"#0C1422"}} className="section-pad">
        <Reveal>
          <div style={{
            background:`linear-gradient(135deg, rgba(249,115,22,.05) 0%, rgba(27,58,107,.12) 100%)`,
            border:"1px solid rgba(249,115,22,.12)",borderRadius:16,
            padding:"52px 48px",
            display:"grid",gridTemplateColumns:"1fr auto",gap:48,alignItems:"center",
          }} className="grid-2">
            <div>
              <div className="divider" style={{marginBottom:24}} />
              <h2 className="display section-title" style={{fontSize:36,fontWeight:800,letterSpacing:"-0.02em",marginBottom:16}}>
                Built by someone who's been in the weeds.
              </h2>
              <p style={{fontSize:16,color:"rgba(241,245,249,.55)",lineHeight:1.75,marginBottom:16,fontWeight:300}}>
                Blaise Ops was started by a business operator — not a software developer pitching to clients they don't understand. We've run the spreadsheets, missed the follow-ups, and felt the pain of a process that doesn't scale.
              </p>
              <p style={{fontSize:16,color:"rgba(241,245,249,.55)",lineHeight:1.75,fontWeight:300}}>
                Every system we build is designed to be used by real teams doing real work — not a proof of concept that looks good in a demo and falls apart on day two.
              </p>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:20}} className="hide-mobile">
              {[{stat:"100%",label:"Custom-Built"},{stat:"Fast",label:"Deployment"},{stat:"0",label:"Tech Jargon"}].map(({stat,label})=>(
                <div key={label} style={{textAlign:"center",padding:"20px 28px",background:"rgba(8,12,21,.6)",borderRadius:12,border:"1px solid rgba(255,255,255,.07)"}}>
                  <div className="display orange" style={{fontSize:28,fontWeight:800}}>{stat}</div>
                  <div style={{fontSize:12,color:"rgba(241,245,249,.4)",fontWeight:500,marginTop:4,letterSpacing:"0.06em",textTransform:"uppercase"}}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* LEAD FORM */}
      <section id="contact" ref={formRef} style={{padding:"96px max(24px, calc((100vw - 1100px)/2))"}} className="section-pad">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"start"}} className="grid-2">
          <Reveal>
            <div>
              <div className="divider" style={{marginBottom:24}} />
              <h2 className="display section-title" style={{fontSize:44,fontWeight:800,letterSpacing:"-0.02em",marginBottom:20}}>
                Tell us what's slowing you down.
              </h2>
              <p style={{fontSize:16,color:"rgba(241,245,249,.55)",lineHeight:1.75,marginBottom:40,fontWeight:300}}>
                Fill out the form and we'll come back to you with a clear idea of what we can build — before any commitment, and without the tech-heavy pitch.
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:20}}>
                {["No obligation — just a conversation","Response within 1 business day","Clear plan before we quote anything"].map(t=>(
                  <div key={t} style={{display:"flex",alignItems:"center",gap:12}}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <circle cx="9" cy="9" r="9" fill="rgba(249,115,22,.12)"/>
                      <path d="M5.5 9l2.5 2.5 5-5" stroke={ORANGE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span style={{fontSize:15,color:"rgba(241,245,249,.65)"}}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            {!submitted ? (
              <div style={{background:"#0F1928",border:"1px solid rgba(255,255,255,.08)",borderRadius:16,padding:"40px 36px"}}>
                <div style={{display:"flex",flexDirection:"column",gap:20}}>
                  <div className="grid-2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                    <div>
                      <label style={{fontSize:13,fontWeight:500,color:"rgba(241,245,249,.6)",display:"block",marginBottom:7}}>Your Name</label>
                      <input className="input-field" placeholder="Ryan B." value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                      {errors.name&&<p className="error-text">{errors.name}</p>}
                    </div>
                    <div>
                      <label style={{fontSize:13,fontWeight:500,color:"rgba(241,245,249,.6)",display:"block",marginBottom:7}}>Business Name</label>
                      <input className="input-field" placeholder="Apex Roofing Ltd." value={form.business} onChange={e=>setForm({...form,business:e.target.value})}/>
                      {errors.business&&<p className="error-text">{errors.business}</p>}
                    </div>
                  </div>
                  <div>
                    <label style={{fontSize:13,fontWeight:500,color:"rgba(241,245,249,.6)",display:"block",marginBottom:7}}>Email Address</label>
                    <input className="input-field" type="email" placeholder="you@yourbusiness.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                    {errors.email&&<p className="error-text">{errors.email}</p>}
                  </div>
                  <div>
                    <label style={{fontSize:13,fontWeight:500,color:"rgba(241,245,249,.6)",display:"block",marginBottom:7}}>What's slowing you down?</label>
                    <textarea className="input-field" rows={5}
                      placeholder="Tell us about the manual work, the chaos, the process that's costing you time every week..."
                      value={form.problem} onChange={e=>setForm({...form,problem:e.target.value})} style={{resize:"vertical"}}/>
                    {errors.problem&&<p className="error-text">{errors.problem}</p>}
                  </div>
                  <button className="btn-primary" onClick={handleSubmit} style={{padding:"15px 24px",borderRadius:10,fontSize:16,width:"100%"}}>
                    Let's Build Your System →
                  </button>
                  <p style={{fontSize:12,color:"rgba(241,245,249,.3)",textAlign:"center"}}>No spam. No sales scripts. Just a real conversation.</p>
                </div>
              </div>
            ) : (
              <div style={{background:"#0F1928",border:"1px solid rgba(74,222,128,.2)",borderRadius:16,padding:"48px 36px",textAlign:"center"}}>
                <div style={{width:60,height:60,borderRadius:"50%",background:"rgba(74,222,128,.1)",border:"1px solid rgba(74,222,128,.3)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 24px"}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12l5 5L20 7" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="display" style={{fontSize:26,fontWeight:700,marginBottom:12}}>We'll be in touch.</h3>
                <p style={{fontSize:15,color:"rgba(241,245,249,.55)",lineHeight:1.65,marginBottom:32,fontWeight:300}}>
                  Thanks for reaching out. We'll review your submission and come back within one business day with a clear next step.
                </p>
                <div style={{background:"rgba(249,115,22,.06)",border:"1px solid rgba(249,115,22,.15)",borderRadius:12,padding:"20px 24px"}}>
                  <p style={{fontSize:14,color:"rgba(241,245,249,.5)",marginBottom:8}}>Want to move faster?</p>
                  <a href="https://calendly.com/blaiseops" target="_blank" rel="noreferrer"
  style={{fontSize:15,fontWeight:500,color:ORANGE,textDecoration:"none"}}>
  Book a 20-min call → calendly.com/blaiseops
</a>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:"96px max(24px, calc((100vw - 1100px)/2))",background:"#0C1422",textAlign:"center"}} className="section-pad">
        <Reveal>
          <div style={{maxWidth:640,margin:"0 auto"}}>
            <p style={{fontSize:13,fontWeight:600,color:ORANGE,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:20}}>Ready when you are</p>
            <h2 className="display section-title" style={{fontSize:48,fontWeight:800,letterSpacing:"-0.02em",marginBottom:20}}>
              If your business feels messy,<br />your systems probably are.
            </h2>
            <p style={{fontSize:17,color:"rgba(241,245,249,.5)",marginBottom:40,lineHeight:1.6,fontWeight:300}}>
              There's a version of your business where the admin runs itself. Let's build it.
            </p>
            <button className="btn-primary" onClick={scrollToForm} style={{padding:"17px 40px",borderRadius:12,fontSize:17}}>
              Fix My Workflow →
            </button>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding:"40px max(24px, calc((100vw - 1100px)/2))",
        borderTop:"1px solid rgba(255,255,255,.06)",
        display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:16,
      }}>
        <LogoMark height={30} />
        <p style={{fontSize:13,color:"rgba(241,245,249,.3)"}}>
          © {new Date().getFullYear()} Blaise Ops. Custom systems for growing businesses.
        </p>
        <div style={{display:"flex",gap:24}}>
          {["Work","Process","Contact"].map(l=>(
            <a key={l} href={`#${l.toLowerCase()}`} className="nav-link" style={{fontSize:13}}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
