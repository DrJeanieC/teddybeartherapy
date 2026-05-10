import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────
   CLINICAL DATA
───────────────────────────────────────────────────── */
const SV = {
  blue: {
    col:"#5B9BD5", bg:"#E6F2FB", border:"#9ECCED", tc:"#144878",
    name:"Dorsal (Blue) – Freeze / Fold",
    lHear:"Permission to be — you are enough exactly as you are",
    lKnow:"You are not alone in this quiet place",
    lDo:"One gentle step toward soft presence and warmth",
    meta_ask:"I wonder what [T]'s favourite kind of gentleness is… do you know?",
    CONNECT:    { hear:"You belong exactly as you are, even in the quiet", know:"Quiet is safe",              do:"One grounding moment",                  ask:"What gentleness does [T] like best?" },
    COOPERATE:  { hear:"Your pace is valid",                              know:"We meet slowly",              do:"One tiny shared signal",                ask:"What helps [T] feel a tiny bit steadier?" },
    COLLABORATE:{ hear:"Small contributions count",                       know:"Tiny ideas grow",             do:"One gentle helping action",             ask:"What warmth would help [T] take one small step?" },
  },
  red: {
    col:"#E06060", bg:"#FBEAEA", border:"#F0A8A8", tc:"#7A1A1A",
    name:"Sympathetic (Red) – Fight / Flight",
    lHear:"Acknowledgement — your big feelings make complete sense",
    lKnow:"You don't have to carry this or fix everything alone",
    lDo:"One small, intentional step using your energy wisely",
    meta_ask:"What do you think [T] wants others to understand when things feel too big for them?",
    CONNECT:    { hear:"You are safe even when your feelings are fast and big", know:"Your body speeds up to protect you",  do:"Direct your power gently",              ask:"What does [T] wish others understood about their fast feelings?" },
    COOPERATE:  { hear:"You don't need to fix everything",                     know:"Real strength is shared strength",    do:"One small shared-agency step",          ask:"What helps [T] steady up just a little?" },
    COLLABORATE:{ hear:"You are valuable even when not in charge",              know:"Collaboration strengthens your ideas",do:"One gentle team-building action",       ask:"What's one small thing [T] might do first as part of the team?" },
  },
  green: {
    col:"#48986A", bg:"#E4F6EC", border:"#88D0AA", tc:"#185A36",
    name:"Ventral (Green) – Tend / Befriend",
    lHear:"Appreciation — thank you, AND you are also cared for",
    lKnow:"You don't earn love — closeness is freely given and mutual",
    lDo:"One right-sized, balanced act of giving AND receiving",
    meta_ask:"I wonder what it felt like for [T] when someone helped them.",
    CONNECT:    { hear:"You are loved even when you are not helping",        know:"Closeness is shared, not earned",   do:"One act of receiving or letting others contribute", ask:"Who helped [T] today, even a tiny bit?" },
    COOPERATE:  { hear:"Your needs also matter",                             know:"Balanced cooperation is mutual",    do:"One shared-agency gesture",                        ask:"What helps [T] remember they don't have to do everything?" },
    COLLABORATE:{ hear:"You contribute without carrying everything",          know:"Offer what the moment needs — not more", do:"One contextual, right-sized step",         ask:"What small piece would [T] choose to add — not the whole plan?" },
  },
};

const SYMS = [
  {id:"cloud",     e:"☁️",l:"Heavy Heart",   d:"Something feels sad or heavy inside",       t:"grief, loss, or sadness"},
  {id:"moon",      e:"🌙",l:"Lonely Nights",  d:"Feeling alone or far from someone loved",   t:"loneliness, separation anxiety, or missing someone"},
  {id:"waves",     e:"🌊",l:"Too Much",        d:"Everything feels too big and too much",     t:"overwhelm or anxiety"},
  {id:"fire",      e:"🔥",l:"Hot Feelings",   d:"Something feels really unfair or wrong",    t:"anger, frustration, or injustice"},
  {id:"lightning", e:"⚡",l:"Big Feelings",   d:"Feelings are very loud and very fast",      t:"emotional dysregulation or intense emotions"},
  {id:"rainbow",   e:"🌈",l:"Big Changes",    d:"Things at home or school are shifting",     t:"family change, transitions, or divorce"},
  {id:"star",      e:"⭐",l:"Almost There",   d:"Trying hard but not quite there yet",       t:"confidence, self-worth, or developmental challenges"},
  {id:"seedling",  e:"🌱",l:"Growing Pains",  d:"Growing up is trickier than it looks",      t:"social skills, friendships, or growing up"},
];

const SYM_PHASE = {cloud:"CONNECT",moon:"CONNECT",waves:"COOPERATE",fire:"COOPERATE",lightning:"COOPERATE",rainbow:"COLLABORATE",star:"COLLABORATE",seedling:"COLLABORATE"};

const SYM_FEEL = {
  cloud:"a sadness that was hard to put into words",
  moon:"a missing that nobody else could quite understand",
  waves:"too many feelings all at once — swirling and crashing together",
  fire:"a hot, fizzing feeling deep in the belly that would not stay still",
  lightning:"feelings that were moving faster than words could catch them",
  rainbow:"a world that kept changing before they could catch up with it",
  star:"a trying-very-hard that somehow did not feel like enough yet",
  seedling:"the tricky, tender work of growing — beautiful and strange all at once",
};

const MOODS = [
  {key:"blue",  scene:["🌑","❄️","🌫️"],bg:"#DAEAF7",border:"#7BAFD4",glow:"rgba(91,155,213,0.35)"},
  {key:"red",   scene:["⚡","🌪️","🔥"], bg:"#F9E2E2",border:"#E06060",glow:"rgba(224,96,96,0.35)"},
  {key:"green", scene:["🌟","☀️","🌿"], bg:"#DCF2E6",border:"#48986A",glow:"rgba(72,152,106,0.35)"},
];

function getAsk(sType, phase, moodKey, tName) {
  if (!moodKey) return "";
  const s = SV[moodKey];
  const isFirst = sType === "first" || sType === "oneDose";
  const raw = isFirst ? s.meta_ask : (s[phase]?.ask || s.meta_ask);
  return raw.replace(/\[T\]/g, tName);
}

function storyParas(tName, tType, symId) {
  const feel = SYM_FEEL[symId] || "something big and hard to name";
  const who  = tType ? `little ${tType}` : "little one";
  return [
    `One quiet morning, deep in the Whispering Wood, a ${who} named ${tName} was sitting beneath the oldest oak tree in the forest.`,
    `The leaves were dancing, and the sunlight was painting little gold patterns on the moss below. But ${tName} was not noticing any of it.`,
    `${tName} was carrying something inside — the feeling of ${feel}.`,
    `The bees were humming. The stream was murmuring. The birds were singing their gentle morning songs. Still, ${tName} sat quietly.`,
    `That's when a soft shadow fell across the path.`,
    `${tName} looked up slowly.`,
    `There, on a branch just above, sat Uncle Owl.`,
    `His eyes were warm and amber-coloured — like late afternoon light through honey. He tilted his great, round head slowly to one side.`,
    `For a long moment, he said nothing at all.`,
    `He only looked.`,
    `And somehow, in that look, ${tName} felt… seen.`,
  ];
}

/* ─────────────────────────────────────────────────────
   COLOURS & HELPERS
───────────────────────────────────────────────────── */
const C = {
  bg:"#FDF8F2", card:"#FFFFFF",
  green:"#4A7A5A", greenL:"#6BA07A", greenPale:"#D6EDD9",
  gold:"#C8882E", goldPale:"#FAF0DC",
  brown:"#6A4228", brownM:"#8A5830", brownL:"#B07848",
  beige:"#E8D8C0", beigeL:"#F5EDE0",
  text:"#3D2B1F", textM:"#7A5E50", textL:"#B09080",
};

const bStyle = (bg, col="#fff", x={}) => ({
  background:bg, color:col, border:"none", borderRadius:50,
  padding:"12px 28px", fontSize:14, fontWeight:700,
  fontFamily:"inherit", cursor:"pointer", ...x,
});

const inpStyle = {
  border:`2px solid ${C.beige}`, borderRadius:12, padding:"12px 15px",
  fontSize:15, color:C.text, background:C.bg, fontFamily:"inherit",
  outline:"none", width:"100%",
};

/* ─────────────────────────────────────────────────────
   SCRIPT SECTION RENDERER
───────────────────────────────────────────────────── */
const ROLES = {
  narr:   {icon:"🎙️",label:"NARRATOR",            bg:C.beigeL, border:C.beige,     tc:C.brownM, serif:false},
  owl:    {icon:"🦉",label:"UNCLE OWL",             bg:"#FAF0DC",border:"#D4A96A",   tc:C.gold,   serif:true },
  phs:    {icon:"✨",label:"UNCLE OWL — Post-Hypnotic Suggestion", bg:"#FAF0DC",border:C.gold,tc:C.gold,serif:true,large:true},
  ask:    {icon:"🧸",label:"TEDDY SPEAKS",           bg:"#E4F6EC",border:"#48986A",   tc:"#185A36",serif:false},
  parent: {icon:"👤",label:"PARENT / CAREGIVER",    bg:"#E6F2FB",border:"#9ECCED",   tc:"#144878",serif:false},
  hw:     {icon:"🏠",label:"FIELDWORK",              bg:"#EDF3FD",border:"#B8D4F0",   tc:"#144878",serif:true },
  note:   {icon:"🔒",label:"CLINICIAN NOTE",         bg:"#FFF8F0",border:"#F0C880",   tc:C.brownM, serif:false,small:true},
};

function ScriptSection({role, title, body, interactive, responseLabel}) {
  const r = ROLES[role] || ROLES.narr;
  if (!body) return null;
  return (
    <div style={{background:r.bg,border:`2px solid ${r.border}`,borderRadius:16,padding:"16px 20px",marginBottom:12}}>
      <div style={{fontFamily:"Baloo 2, sans-serif",fontSize:11,fontWeight:700,color:r.tc,textTransform:"uppercase",letterSpacing:0.7,marginBottom:9}}>
        {r.icon} {title || r.label}
      </div>
      <p style={{fontFamily:r.serif?"Crimson Text, Georgia, serif":"Nunito, sans-serif",fontSize:r.large?17:r.small?13:15,lineHeight:r.serif?1.9:1.65,color:C.text,margin:0,fontStyle:r.serif?"italic":"normal",fontWeight:r.large?600:400}}>
        {body}
      </p>
      {interactive && (
        <div style={{marginTop:10,border:`2px dashed ${r.border}`,borderRadius:10,padding:"10px 14px",background:"rgba(255,255,255,0.6)"}}>
          <p style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:r.tc}}>
            {responseLabel || "Child speaks as Teddy — pause and listen"}
          </p>
          <div style={{height:26,borderBottom:`1px dotted ${C.beige}`}}/>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────
   MAIN
───────────────────────────────────────────────────── */
export default function TBTTool() {
  const [screen, setScreen]   = useState("welcome");
  const [sType,  setSType]    = useState(null);
  const [child,  setChild]    = useState("");
  const [parentN,setParentN]  = useState("");
  const [teddy,  setTeddy]    = useState("");
  const [tType,  setTType]    = useState("");
  const [mood,   setMood]     = useState(null);
  const [pMood,  setPMood]    = useState(null);
  const [sym,    setSym]      = useState(null);
  const [phase,  setPhase]    = useState("CONNECT");
  const [script, setScript]   = useState(null);
  const [loading,setLoading]  = useState(false);
  const [inpErr, setInpErr]   = useState("");
  const [apiErr, setApiErr]   = useState("");

  const rChild  = useRef(); const rParent = useRef();
  const rTName  = useRef(); const rTType  = useRef();

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Baloo+2:wght@600;700;800&family=Crimson+Text:ital,wght@0,400;1,400;1,600&display=swap";
    document.head.appendChild(link);
    const s = document.createElement("style");
    s.textContent = `
      @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
      @keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
      @keyframes popIn{0%{transform:scale(.8);opacity:0}80%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}
      @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      .f{animation:floatY 3.5s ease-in-out infinite}
      .fd{animation:fadeUp .38s ease both}
      .pp{animation:popIn .3s ease both}
      .sp{animation:spin 1.4s linear infinite;display:inline-block}
      *{box-sizing:border-box}
      textarea,input{outline:none;font-family:inherit}
      ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:${C.brownL};border-radius:3px}
    `;
    document.head.appendChild(s);
  }, []);

  useEffect(() => { if (sym) setPhase(SYM_PHASE[sym] || "CONNECT"); }, [sym]);

  const tName   = teddy || "Teddy";
  const sv      = mood  ? SV[mood]  : null;
  const pSv     = pMood ? SV[pMood] : null;
  const symData = SYMS.find(s => s.id === sym);
  const askQ    = getAsk(sType, phase, mood, tName);

  const goSetup = () => { setChild(rChild.current?.value||""); setParentN(rParent.current?.value||""); setInpErr(""); setScreen("teddy"); };
  const goMood  = () => {
    const n = (rTName.current?.value||"").trim();
    if (!n) { setInpErr("Please give your Teddy a name first!"); return; }
    setInpErr(""); setTeddy(n); setTType((rTType.current?.value||"").trim()); setScreen("mood");
  };
  const afterMood      = () => { if (sType==="parentChild") setScreen("parentMood"); else setScreen("symbol"); };
  const afterParentMood = () => setScreen("symbol");
  const afterSymbol    = () => { if (sType==="first"||sType==="oneDose") setScreen("story"); else setScreen("phase"); };
  const reset = () => { setScreen("welcome");setScript(null);setSType(null);setChild("");setParentN("");setTeddy("");setTType("");setMood(null);setPMood(null);setSym(null);setPhase("CONNECT");setInpErr("");setApiErr(""); };

  /* ─── API CALL ─────────────────────────────────────── */
  const generate = async () => {
    setLoading(true); setApiErr("");

    const phD  = sv?.[phase] || {};
    const hear = phD.hear || sv?.lHear || "";
    const know = phD.know || sv?.lKnow || "";
    const doDo = phD.do   || sv?.lDo   || "";

    const ctx = [
      `Teddy Bear Therapy (TBT) session script request.`,
      `Teddy: ${tType||"animal"} named ${tName}. Child: ${child||"child"}.`,
      `Nervous system state: ${sv?.name||"unknown"}. Story theme: ${symData?.t||"unknown"}.`,
      `Treatment phase: ${phase}. Hear: ${hear}. Know: ${know}. Do: ${doDo}.`,
      pSv ? `Parent or caregiver ${parentN||""} is also present. Parent state: ${pSv.name}.` : "",
      `TBT rules: Uncle Owl always speaks directly to the teddy, never to the child. Voice is warm, wise, poetic. Therapist reads all narrator parts aloud. Child speaks as their teddy throughout.`,
    ].filter(Boolean).join(" ");

    /* Field descriptions per session type */
    const fields = {
      first: [
        `"open": narrator introduces the Whispering Wood story game warmly (2 sentences)`,
        `"meet": narrator invites the child to introduce their teddy — who are they and what is special about them (2 sentences)`,
        `"greet": Uncle Owl notices and warmly greets ${tName} for the very first time (2 sentences)`,
        `"qLikes": Uncle Owl asks what ${tName} loves and enjoys most (one warm question)`,
        `"qDislikes": Uncle Owl gently asks what ${tName} finds really hard or tricky (one gentle question)`,
        `"qChallenge": Uncle Owl asks what ${tName}'s biggest wish is right now (one question)`,
        `"qSolution": Uncle Owl asks what ${tName} thinks might help — their own idea (one question)`,
        `"owlClose": Uncle Owl says a warm goodbye and promises to think about what ${tName} shared (1-2 sentences)`,
        `"end": narrator closes the session warmly and gives one small thing to notice this week (1-2 sentences)`,
        `"note": one clinical sentence on what to listen for in the child's answers`,
      ],
      oneDose: [
        `"open": narrator introduces the Whispering Wood story game (2 sentences)`,
        `"meet": narrator invites the child to introduce their teddy (2 sentences)`,
        `"greet": Uncle Owl meets ${tName} for the first time (2 sentences)`,
        `"qLikes": Uncle Owl asks what ${tName} loves (one warm question)`,
        `"qDislikes": Uncle Owl asks what ${tName} finds hard (one gentle question)`,
        `"qChallenge": Uncle Owl asks ${tName}'s biggest wish (one question)`,
        `"qSolution": Uncle Owl asks ${tName}'s own idea to help (one question)`,
        `"phs": Uncle Owl's post-hypnotic suggestion — target the ${sv?.name||""} nervous system mechanism not just the symptom; use nature metaphor; weave in ${tName}'s state-specific qualities; present tense positive; deliver the Hear message and Know message; plant the Do seed; end with felt safety (4-5 sentences)`,
        `"owlClose": Uncle Owl's warm closing after the PHS (1-2 sentences)`,
        `"hw": warm magical fieldwork for ${tName} to do at home this week (1-2 sentences)`,
        `"end": narrator closes the session (1 sentence)`,
        `"note": one clinical sentence on mechanism targeted`,
      ],
      followUp: [
        `"open": narrator opens — ${tName} returns to the Whispering Wood (2 sentences)`,
        `"greet": Uncle Owl warmly greets ${tName}, notices something has shifted (2 sentences)`,
        `"reflect": Uncle Owl gently mirrors what ${tName} is carrying today — pure warm empathy, no fixing (2 sentences)`,
        `"receive": Uncle Owl warmly receives whatever ${tName} shared in response to the ask question (1 sentence)`,
        `"phs": post-hypnotic suggestion — target the ${sv?.name||""} nervous system mechanism; use nature metaphor; present tense positive; deliver Hear message and Know message; plant Do seed; end with felt safety (4-5 sentences)`,
        `"hw": warm magical fieldwork (1-2 sentences)`,
        `"end": narrator closes (1 sentence)`,
        `"note": one clinical sentence on mechanism targeted and what to build on next session`,
      ],
      parentChild: [
        `"open": narrator opens — ${tName} and ${parentN||"the caregiver"} arrive in the forest together (2 sentences)`,
        `"toTeddy": Uncle Owl warmly addresses ${tName} (2 sentences)`,
        `"reflect": Uncle Owl gently mirrors what ${tName} is carrying (2 sentences)`,
        `"toParent": Uncle Owl gently turns his attention to ${parentN||"the caregiver"} also present (1 sentence)`,
        `"toParentMsg": Uncle Owl says something warm to ${parentN||"the caregiver"} about their connection to ${tName} (2 sentences)`,
        `"askParent": Uncle Owl offers a gentle reflection question for ${parentN||"the caregiver"} (one question)`,
        `"phs": relational post-hypnotic suggestion — address both ${tName}'s nervous system mechanism and ${parentN||"the caregiver"}'s role as co-regulator; include both Hear messages; end with warmth and connection between them (4-5 sentences)`,
        `"hw": warm joint fieldwork for ${tName} and ${parentN||"the caregiver"} to do together (1-2 sentences)`,
        `"end": narrator closes (1 sentence)`,
        `"note": one clinical sentence on the relational mechanism targeted`,
      ],
    };

    const fieldList = (fields[sType||"followUp"]||fields.followUp).join("\n");

    const prompt = `${ctx}

Write this TBT session script and return it as a JSON object. Each key below is a field name; the description tells you what to write as its value.

${fieldList}

Return only the JSON object with those exact keys. Do not include any explanation, markdown formatting, or code fences — just the raw JSON.`;

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{role:"user", content: prompt}],
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.type==="error") throw new Error(data.error?.message || "API error");
      if (!data.content?.length) throw new Error("Empty API response");

      const raw = data.content.map(b => b.text||"").join("").trim();

      /* Three-strategy JSON extraction */
      let parsed = null;

      // 1. Direct parse (model returned clean JSON)
      try { parsed = JSON.parse(raw); } catch {}

      // 2. Strip markdown fences then parse
      if (!parsed) {
        const stripped = raw.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"").trim();
        try { parsed = JSON.parse(stripped); } catch {}
      }

      // 3. Grab the outermost { ... } block
      if (!parsed) {
        const s = raw.indexOf("{"), e = raw.lastIndexOf("}");
        if (s !== -1 && e > s) try { parsed = JSON.parse(raw.slice(s, e+1)); } catch {}
      }

      if (!parsed) throw new Error("Response did not contain valid JSON");

      setScript(parsed);
      setScreen("script");
    } catch(e) {
      console.error("TBT error:", e);
      setApiErr(`Could not generate script: ${e.message}. Please try again.`);
    }
    setLoading(false);
  };

  /* ─── Layout helpers ─────────────────────────────── */
  const W = ({children}) => (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"Nunito, sans-serif",color:C.text,paddingBottom:48}}>{children}</div>
  );
  const Steps = ({n,total=7}) => (
    <div style={{display:"flex",justifyContent:"center",gap:6,padding:"20px 0 2px"}}>
      {Array.from({length:total},(_,i)=><div key={i} style={{height:7,width:i<n?24:7,borderRadius:4,background:i<n?C.green:C.beige,transition:"all 0.3s"}}/>)}
    </div>
  );
  const BackBtn = ({to}) => <button onClick={()=>setScreen(to)} style={bStyle("transparent",C.textM,{border:`2px solid ${C.beige}`,padding:"10px 22px",fontSize:13})}>← Back</button>;
  const NextBtn = ({label="Next →",onClick,disabled}) => <button onClick={onClick} disabled={disabled} style={bStyle(disabled?C.beige:C.green,disabled?C.textL:"#fff",{boxShadow:disabled?"none":`0 4px 14px rgba(74,122,90,0.28)`,cursor:disabled?"default":"pointer"})}>{label}</button>;

  /* ══════════════════════════════════════════════
     WELCOME
  ══════════════════════════════════════════════ */
  if (screen==="welcome") return (
    <W><div style={{maxWidth:500,margin:"0 auto",padding:"56px 24px 0",textAlign:"center"}}>
      <div className="f" style={{fontSize:80}}>🦉</div>
      <h1 style={{fontFamily:"Baloo 2, sans-serif",fontSize:33,fontWeight:800,color:C.brown,margin:"8px 0 6px"}}>Teddy Bear Therapy</h1>
      <p style={{fontSize:16,fontWeight:700,color:C.green,margin:"0 0 10px"}}>Uncle Owl's Session Tool</p>
      <p style={{fontSize:13,color:C.textM,maxWidth:380,margin:"0 auto 30px",lineHeight:1.75}}>A guided, AI-powered clinical companion for TBT sessions — for therapists, children, and families.</p>
      <div style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:8,marginBottom:34}}>
        {["🧸 Story game","🦉 Uncle Owl script","✨ Post-hypnotic suggestions","📖 Co-reading story","🎭 Child plays teddy"].map(t=>(
          <span key={t} style={{background:C.goldPale,color:C.brownM,padding:"5px 14px",borderRadius:20,fontSize:12,fontWeight:700}}>{t}</span>
        ))}
      </div>
      <button className="pp" onClick={()=>setScreen("type")} style={bStyle(`linear-gradient(135deg,${C.green},${C.greenL})`,undefined,{padding:"15px 48px",fontSize:17,fontFamily:"Baloo 2, sans-serif",fontWeight:800,boxShadow:`0 6px 22px rgba(74,122,90,0.32)`})}>
        Begin Session 🌿
      </button>
      <p style={{marginTop:28,fontSize:11,color:C.textL}}>© Charl Vorster & Jeanie Cavé — Impact Training 2025</p>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     SESSION TYPE
  ══════════════════════════════════════════════ */
  if (screen==="type") return (
    <W><Steps n={1}/>
    <div className="fd" style={{maxWidth:600,margin:"0 auto",padding:"22px 22px"}}>
      <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:24,color:C.brown,textAlign:"center",margin:"0 0 4px"}}>Choose Session Type</h2>
      <p style={{textAlign:"center",color:C.textM,fontSize:13,marginBottom:22}}>Select the TBT format for today</p>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {[
          {id:"first",      e:"🌱",t:"Session 1 — First Session",    sub:"Introduce game · Elicit likes/dislikes · Get child's solution",col:C.green,  d:"Introduce the Whispering Wood. Uncle Owl meets the teddy for the first time. Likes, dislikes and challenge are discovered through the story. No PHS yet."},
          {id:"oneDose",    e:"⚡",t:"One-Dose TBT",                  sub:"Session 1 structure + Uncle Owl PHS in one session",          col:"#6A5ACD",d:"Full first-session introduction AND Uncle Owl post-hypnotic suggestion in one session. For time-limited or single-dose work."},
          {id:"followUp",   e:"🔄",t:"Follow-Up Session",             sub:"Session 2+ · Phase-based · Uncle Owl returns",                col:C.gold,   d:"Uncle Owl returns to the Whispering Wood. Uses current treatment phase. No likes/dislikes needed."},
          {id:"parentChild",e:"👨‍👧",t:"Parent-Child Session",         sub:"Relational focus · Both parent and child present",            col:"#E06060", d:"Parent and child together. Both polyvagal states captured. Uncle Owl addresses child AND the parent-child relational dynamic."},
        ].map(opt=>{
          const sel=sType===opt.id;
          return <div key={opt.id} onClick={()=>{setSType(opt.id);setScreen("setup");}} style={{background:sel?opt.col+"16":C.card,border:`2.5px solid ${sel?opt.col:C.beige}`,borderRadius:20,padding:"16px 20px",cursor:"pointer",display:"flex",gap:16,alignItems:"flex-start",transition:"all 0.18s"}}>
            <div style={{fontSize:36,flexShrink:0,lineHeight:1,marginTop:2}}>{opt.e}</div>
            <div>
              <div style={{fontFamily:"Baloo 2, sans-serif",fontWeight:800,fontSize:16,color:C.text,marginBottom:2}}>{opt.t}</div>
              <div style={{fontSize:11,fontWeight:700,color:opt.col,textTransform:"uppercase",letterSpacing:0.6,marginBottom:5}}>{opt.sub}</div>
              <div style={{fontSize:13,color:C.textM,lineHeight:1.5}}>{opt.d}</div>
            </div>
          </div>;
        })}
      </div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     SETUP
  ══════════════════════════════════════════════ */
  if (screen==="setup") return (
    <W><Steps n={2}/>
    <div className="fd" style={{maxWidth:440,margin:"0 auto",padding:"22px 22px"}}>
      <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:24,color:C.brown,textAlign:"center",margin:"0 0 4px"}}>Session Details</h2>
      <p style={{textAlign:"center",color:C.textM,fontSize:13,marginBottom:20}}>Clinician — enter session info</p>
      <div style={{background:C.card,borderRadius:20,padding:24,boxShadow:`0 4px 20px rgba(61,43,31,0.08)`,display:"flex",flexDirection:"column",gap:16}}>
        {[
          {lbl:"Child's Name",ref:rChild,ph:"e.g. Lily",dv:child},
          ...(sType==="parentChild"?[{lbl:"Parent / Caregiver Name",ref:rParent,ph:"e.g. Sarah",dv:parentN}]:[]),
        ].map(f=>(
          <label key={f.lbl} style={{display:"flex",flexDirection:"column",gap:6}}>
            <span style={{fontSize:11,fontWeight:800,color:C.brownM,textTransform:"uppercase",letterSpacing:0.8}}>{f.lbl}</span>
            <input ref={f.ref} type="text" placeholder={f.ph} defaultValue={f.dv} style={inpStyle}/>
          </label>
        ))}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:22}}><BackBtn to="type"/><NextBtn onClick={goSetup}/></div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     TEDDY
  ══════════════════════════════════════════════ */
  if (screen==="teddy") return (
    <W><Steps n={3}/>
    <div className="fd" style={{maxWidth:460,margin:"0 auto",padding:"22px 22px"}}>
      <div style={{textAlign:"center",marginBottom:20}}>
        {child&&<div style={{fontSize:13,fontWeight:800,color:C.green,textTransform:"uppercase",letterSpacing:0.8,marginBottom:6}}>{child}'s turn ✨</div>}
        <div className="f" style={{fontSize:64}}>🧸</div>
        <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:26,color:C.brown,margin:"8px 0 6px"}}>Tell us about your Teddy!</h2>
        <p style={{fontSize:14,color:C.textM}}>The one you brought with you today</p>
      </div>
      <div style={{background:C.card,borderRadius:22,padding:26,boxShadow:`0 4px 20px rgba(61,43,31,0.09)`,display:"flex",flexDirection:"column",gap:20}}>
        <div>
          <label style={{fontSize:15,fontWeight:800,color:C.brown,display:"block",marginBottom:8}}>🏷️ What is your Teddy's name?</label>
          <input ref={rTName} type="text" placeholder="e.g. Buttons, Bear-Bear, Rosie…" defaultValue={teddy}
            style={{...inpStyle,fontSize:18,fontWeight:700,textAlign:"center",color:C.brown,background:C.beigeL}}/>
          {inpErr&&<p style={{margin:"6px 0 0",fontSize:12,color:"#B02020",fontWeight:700}}>⚠️ {inpErr}</p>}
        </div>
        <div>
          <label style={{fontSize:15,fontWeight:800,color:C.brown,display:"block",marginBottom:10}}>🐾 What kind of animal is your Teddy?</label>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:10}}>
            {["Bear","Bunny","Dog","Cat","Elephant","Lion","Fox","Penguin","Other"].map(t=>(
              <button key={t} onClick={()=>{if(rTType.current)rTType.current.value=t==="Other"?"":t;}} style={{padding:"9px 4px",borderRadius:11,border:`2px solid ${C.beige}`,background:C.bg,color:C.textM,fontSize:13,fontWeight:700,fontFamily:"inherit",cursor:"pointer"}}>{t}</button>
            ))}
          </div>
          <input ref={rTType} type="text" placeholder="Or type here (e.g. Dragon, Unicorn…)" defaultValue={tType} style={{...inpStyle,fontSize:14}}/>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:22}}><BackBtn to="setup"/><NextBtn onClick={goMood}/></div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     MOOD — pure visuals
  ══════════════════════════════════════════════ */
  if (screen==="mood") return (
    <W><Steps n={4}/>
    <div className="fd" style={{maxWidth:460,margin:"0 auto",padding:"20px 22px"}}>
      <div style={{textAlign:"center",marginBottom:26}}>
        <div className="f" style={{fontSize:52,marginBottom:8}}>🧸</div>
        <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:26,color:C.brown,margin:"0 0 6px"}}>How is {tName} feeling today?</h2>
        <p style={{fontSize:14,color:C.textM}}>Choose the picture that feels most right</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {MOODS.map(m=>{const sel=mood===m.key;return(
          <div key={m.key} onClick={()=>setMood(m.key)} style={{background:sel?m.bg:C.card,border:`3px solid ${sel?m.border:C.beige}`,borderRadius:24,padding:"22px 18px",cursor:"pointer",transition:"all 0.2s",boxShadow:sel?`0 6px 24px ${m.glow}`:`0 2px 10px rgba(61,43,31,0.06)`,transform:sel?"scale(1.03)":"scale(1)",display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
            {m.scene.map((e,i)=><span key={i} style={{fontSize:i===1?58:38,lineHeight:1,opacity:sel?1:0.75,transition:"opacity 0.2s"}}>{e}</span>)}
            {sel&&<span style={{marginLeft:8,fontSize:22,flexShrink:0}}>✅</span>}
          </div>
        );})}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}><BackBtn to="teddy"/><NextBtn onClick={afterMood} disabled={!mood}/></div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     PARENT MOOD (parent-child only)
  ══════════════════════════════════════════════ */
  if (screen==="parentMood") return (
    <W><Steps n={5}/>
    <div className="fd" style={{maxWidth:460,margin:"0 auto",padding:"20px 22px"}}>
      <div style={{textAlign:"center",marginBottom:26}}>
        <div className="f" style={{fontSize:52,marginBottom:8}}>👤</div>
        <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:24,color:C.brown,margin:"0 0 6px"}}>How is {parentN||"the caregiver"} feeling?</h2>
        <p style={{fontSize:14,color:C.textM}}>Choose the picture that feels most true for {parentN||"them"}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:14}}>
        {MOODS.map(m=>{const sel=pMood===m.key;return(
          <div key={m.key} onClick={()=>setPMood(m.key)} style={{background:sel?m.bg:C.card,border:`3px solid ${sel?m.border:C.beige}`,borderRadius:24,padding:"20px 18px",cursor:"pointer",transition:"all 0.2s",boxShadow:sel?`0 6px 24px ${m.glow}`:`0 2px 10px rgba(61,43,31,0.06)`,transform:sel?"scale(1.03)":"scale(1)",display:"flex",alignItems:"center",justifyContent:"center",gap:14}}>
            {m.scene.map((e,i)=><span key={i} style={{fontSize:i===1?52:34,lineHeight:1,opacity:sel?1:0.75}}>{e}</span>)}
            {sel&&<span style={{marginLeft:8,fontSize:20}}>✅</span>}
          </div>
        );})}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:24}}><BackBtn to="mood"/><NextBtn onClick={afterParentMood} disabled={!pMood}/></div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     SYMBOL
  ══════════════════════════════════════════════ */
  if (screen==="symbol") return (
    <W><Steps n={sType==="parentChild"?6:5}/>
    <div className="fd" style={{maxWidth:520,margin:"0 auto",padding:"20px 20px"}}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:26,color:C.brown,margin:"0 0 6px"}}>What's happening in {tName}'s world? 🌍</h2>
        <p style={{fontSize:14,color:C.textM}}>Choose the picture that matches {tName}'s challenge today</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
        {SYMS.map(s=>{const sel=sym===s.id;return(
          <div key={s.id} onClick={()=>setSym(s.id)} style={{background:sel?C.goldPale:C.card,border:`3px solid ${sel?C.gold:C.beige}`,borderRadius:18,padding:"13px 15px",cursor:"pointer",display:"flex",alignItems:"center",gap:11,boxShadow:sel?`0 5px 18px rgba(200,136,46,0.28)`:`0 2px 8px rgba(61,43,31,0.06)`,transition:"all 0.18s",transform:sel?"scale(1.03)":"scale(1)"}}>
            <span style={{fontSize:30,flexShrink:0}}>{s.e}</span>
            <div><div style={{fontWeight:800,fontSize:13,color:C.text,marginBottom:2}}>{s.l}</div><div style={{fontSize:11,color:C.textM,lineHeight:1.4}}>{s.d}</div></div>
          </div>
        );})}
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:20}}>
        <BackBtn to={sType==="parentChild"?"parentMood":"mood"}/><NextBtn onClick={afterSymbol} disabled={!sym}/>
      </div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     PHASE (follow-up & parent-child)
  ══════════════════════════════════════════════ */
  if (screen==="phase") return (
    <W><Steps n={sType==="parentChild"?7:6}/>
    <div className="fd" style={{maxWidth:480,margin:"0 auto",padding:"22px 22px"}}>
      <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:24,color:C.brown,textAlign:"center",margin:"0 0 4px"}}>Treatment Phase 🔒</h2>
      <p style={{textAlign:"center",color:C.textM,fontSize:13,marginBottom:20}}>Auto-suggested from symbol — confirm or adjust</p>
      {sv&&symData&&<div style={{background:sv.bg,border:`1.5px solid ${sv.border}`,borderRadius:12,padding:"10px 15px",marginBottom:18,fontSize:12,color:sv.tc,fontWeight:600}}>{sv.name} · {symData.e} {symData.l}</div>}
      <div style={{display:"flex",gap:10,marginBottom:20}}>
        {["CONNECT","COOPERATE","COLLABORATE"].map(ph=>(
          <button key={ph} onClick={()=>setPhase(ph)} style={{flex:1,padding:"14px 6px",borderRadius:14,border:`2.5px solid ${phase===ph?C.green:C.beige}`,background:phase===ph?C.greenPale:C.card,color:phase===ph?C.green:C.textM,fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:"inherit",transition:"all 0.15s"}}>
            {ph}
          </button>
        ))}
      </div>
      {sv&&(
        <div style={{background:C.card,borderRadius:16,padding:18,boxShadow:`0 3px 14px rgba(61,43,31,0.08)`,fontSize:13}}>
          <div style={{fontFamily:"Baloo 2, sans-serif",fontSize:11,fontWeight:700,color:C.brownM,textTransform:"uppercase",letterSpacing:0.7,marginBottom:10}}>Framework for this session</div>
          {[["👂 Hear",sv[phase]?.hear||sv.lHear],["💡 Know",sv[phase]?.know||sv.lKnow],["🌱 Do",sv[phase]?.do||sv.lDo],["❓ Ask",askQ]].map(([k,v])=>(
            <div key={k} style={{marginBottom:8,fontSize:13}}><span style={{fontWeight:700,color:C.brownM}}>{k}: </span><span style={{color:C.textM,fontStyle:k.includes("Ask")?"italic":"normal"}}>"{v}"</span></div>
          ))}
        </div>
      )}
      <div style={{display:"flex",justifyContent:"space-between",marginTop:22}}><BackBtn to="symbol"/><NextBtn label="Begin Story 📖" onClick={()=>setScreen("story")}/></div>
    </div></W>
  );

  /* ══════════════════════════════════════════════
     STORY — co-reading + generate
  ══════════════════════════════════════════════ */
  if (screen==="story") {
    const backTo = (sType==="first"||sType==="oneDose")?"symbol":"phase";
    const paras  = storyParas(tName,tType,sym);
    return (
      <W><Steps n={7}/>
      <div className="fd" style={{maxWidth:580,margin:"0 auto",padding:"20px 22px"}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:13,fontWeight:800,color:C.green,textTransform:"uppercase",letterSpacing:1,marginBottom:6}}>📖 Read together</div>
          <h2 style={{fontFamily:"Baloo 2, sans-serif",fontSize:26,color:C.brown,margin:"0 0 4px"}}>The Story of {tName}</h2>
          <p style={{fontSize:13,color:C.textM}}>Clinician and {child||"child"} read aloud together</p>
        </div>
        <div style={{background:C.card,borderRadius:22,boxShadow:`0 6px 28px rgba(61,43,31,0.10)`,border:`2px solid ${C.beige}`,overflow:"hidden",marginBottom:20}}>
          <div style={{background:C.goldPale,borderBottom:`2px solid ${C.beige}`,padding:"13px 22px",display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:20}}>🌲</span>
            <span style={{fontFamily:"Baloo 2, sans-serif",fontWeight:800,fontSize:14,color:C.brown}}>The Whispering Wood</span>
            <span style={{marginLeft:"auto",fontSize:20}}>🦉</span>
          </div>
          <div style={{padding:"26px 28px"}}>
            {paras.map((p,i)=>{const sh=p.length<42;return(
              <p key={i} style={{fontFamily:"Crimson Text, Georgia, serif",fontSize:sh?17:16,lineHeight:sh?1.4:1.85,color:sh?C.brownM:C.text,fontStyle:sh?"italic":"normal",fontWeight:sh?600:400,textAlign:sh?"center":"left",margin:`0 0 ${sh?20:15}px`}}>{p}</p>
            );})}
          </div>
        </div>
        {apiErr&&<div style={{background:"#FFF0F0",border:"1.5px solid #F0A0A0",borderRadius:12,padding:"11px 15px",marginBottom:14,fontSize:13,color:"#8A2020"}}>⚠️ {apiErr}</div>}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <BackBtn to={backTo}/>
          <button onClick={generate} disabled={loading} style={bStyle(loading?C.beige:`linear-gradient(135deg,${C.green},${C.greenL})`,loading?C.textL:undefined,{padding:"14px 30px",fontSize:16,fontFamily:"Baloo 2, sans-serif",fontWeight:800,boxShadow:loading?"none":`0 6px 20px rgba(74,122,90,0.32)`,cursor:loading?"default":"pointer"})}>
            {loading?<span style={{display:"flex",alignItems:"center",gap:8}}><span className="sp">🦉</span>Uncle Owl is thinking…</span>:"🦉 Uncle Owl Appears…"}
          </button>
        </div>
      </div></W>
    );
  }

  /* ══════════════════════════════════════════════
     SCRIPT — theatrical display
  ══════════════════════════════════════════════ */
  if (screen==="script") {
    if (!script) return <W><div style={{textAlign:"center",padding:80,fontSize:48}}>🦉</div></W>;
    if (script.error) return (
      <W><div style={{textAlign:"center",padding:60,maxWidth:400,margin:"0 auto"}}>
        <div style={{fontSize:56,marginBottom:12}}>😔</div>
        <h3 style={{fontFamily:"Baloo 2, sans-serif",color:C.brown}}>Something went wrong</h3>
        <p style={{color:C.textM,fontSize:13,marginBottom:20}}>The script could not be generated. Let's try again.</p>
        <button onClick={()=>{setScript(null);setApiErr("");setScreen("story");}} style={bStyle(C.green)}>Try Again</button>
      </div></W>
    );

    const aq = askQ;
    const sections = sType==="first" ? [
      {role:"narr",body:script.open},
      {role:"narr",title:"NARRATOR — Introduce the Teddy",body:script.meet,interactive:true,responseLabel:`${child||"Child"} introduces ${tName} — who are they? (child speaks as teddy)`},
      {role:"owl", body:script.greet},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — What does Teddy LOVE?",body:script.qLikes,interactive:true,responseLabel:`${tName} speaks — note Likes`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — What does Teddy find HARD?",body:script.qDislikes,interactive:true,responseLabel:`${tName} speaks — note Dislikes`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — Teddy's biggest WISH",body:script.qChallenge,interactive:true,responseLabel:`${tName} speaks — note the Challenge`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — Teddy's own idea",body:script.qSolution,interactive:true,responseLabel:`${tName}'s solution — what does ${child||"child"} think might help?`},
      {role:"owl", title:"UNCLE OWL — Closing",body:script.owlClose},
      {role:"narr",title:"NARRATOR — Close Session",body:script.end},
      {role:"note",body:script.note},
    ] : sType==="oneDose" ? [
      {role:"narr",body:script.open},
      {role:"narr",title:"NARRATOR — Introduce the Teddy",body:script.meet,interactive:true,responseLabel:`${child||"Child"} introduces ${tName} (child speaks as teddy)`},
      {role:"owl", body:script.greet},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — What does Teddy LOVE?",body:script.qLikes,interactive:true,responseLabel:`${tName} speaks — note Likes`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — What does Teddy find HARD?",body:script.qDislikes,interactive:true,responseLabel:`${tName} speaks — note Dislikes`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — Teddy's biggest WISH",body:script.qChallenge,interactive:true,responseLabel:`${tName} speaks — note the Challenge`},
      {role:"ask", title:"🧸 UNCLE OWL ASKS — Teddy's own idea",body:script.qSolution,interactive:true,responseLabel:`${tName}'s solution`},
      {role:"phs", body:script.phs},
      {role:"owl", title:"UNCLE OWL — Closing",body:script.owlClose},
      {role:"hw",  title:`🏠 FIELDWORK for ${tName}`,body:script.hw},
      {role:"narr",title:"NARRATOR — Close Session",body:script.end},
      {role:"note",body:script.note},
    ] : sType==="followUp" ? [
      {role:"narr",body:script.open},
      {role:"owl", body:script.greet},
      {role:"owl", title:"UNCLE OWL — Empathic Reflection",body:script.reflect},
      {role:"ask", title:"🧸 UNCLE OWL ASKS (Framework Question)",body:aq,interactive:true,responseLabel:`${tName} speaks — ${child||"child"} answers as their teddy`},
      {role:"owl", title:"UNCLE OWL — Receives the Answer",body:script.receive},
      {role:"phs", body:script.phs},
      {role:"hw",  title:`🏠 FIELDWORK for ${tName}`,body:script.hw},
      {role:"narr",title:"NARRATOR — Close Session",body:script.end},
      {role:"note",body:script.note},
    ] : /* parentChild */ [
      {role:"narr",  body:script.open},
      {role:"owl",   title:"UNCLE OWL — to Teddy",body:script.toTeddy},
      {role:"owl",   title:"UNCLE OWL — Empathic Reflection",body:script.reflect},
      {role:"ask",   title:"🧸 UNCLE OWL ASKS TEDDY (Framework Question)",body:aq,interactive:true,responseLabel:`${tName} speaks — ${child||"child"} answers as their teddy`},
      {role:"owl",   title:"UNCLE OWL — Turns to Caregiver",body:script.toParent},
      {role:"parent",title:`UNCLE OWL — to ${parentN||"Caregiver"}`,body:script.toParentMsg},
      {role:"parent",title:`UNCLE OWL ASKS ${(parentN||"PARENT").toUpperCase()}`,body:script.askParent,interactive:true,responseLabel:`${parentN||"Parent"} reflects aloud`},
      {role:"phs",   body:script.phs},
      {role:"hw",    title:`🏠 FIELDWORK for ${tName} & ${parentN||"Family"}`,body:script.hw},
      {role:"narr",  title:"NARRATOR — Close Session",body:script.end},
      {role:"note",  body:script.note},
    ];

    return (
      <W><div style={{maxWidth:640,margin:"0 auto",padding:"22px 20px"}}>
        <div className="fd" style={{textAlign:"center",marginBottom:22}}>
          <div className="f" style={{fontSize:58,marginBottom:6}}>🦉</div>
          <h1 style={{fontFamily:"Baloo 2, sans-serif",fontSize:25,color:C.brown,margin:"0 0 4px"}}>Uncle Owl's Script</h1>
          <p style={{fontSize:12,color:C.textM,margin:"0 0 10px"}}>
            {{first:"Session 1",oneDose:"One-Dose",followUp:"Follow-Up",parentChild:"Parent-Child"}[sType]} · {child||"Child"} · {tType||"Teddy"} "{tName}" · {phase}
          </p>
          <div style={{display:"flex",justifyContent:"center",gap:8,flexWrap:"wrap"}}>
            {sv&&<span style={{background:sv.bg,color:sv.tc,border:`1.5px solid ${sv.border}`,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700}}>{sv.name}</span>}
            {pSv&&<span style={{background:pSv.bg,color:pSv.tc,border:`1.5px solid ${pSv.border}`,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700}}>{parentN||"Parent"}: {pSv.name}</span>}
          </div>
        </div>

        {sections.filter(s=>s.body).map((s,i)=>(
          <ScriptSection key={i} role={s.role} title={s.title} body={s.body} interactive={s.interactive} responseLabel={s.responseLabel}/>
        ))}

        <div style={{display:"flex",gap:10,flexWrap:"wrap",justifyContent:"center",marginTop:10}}>
          <button onClick={()=>window.print()} style={bStyle("transparent",C.green,{border:`2px solid ${C.green}`,padding:"10px 22px",fontSize:13})}>🖨️ Print</button>
          <button onClick={()=>{setScript(null);setApiErr("");setScreen("story");}} style={bStyle(C.goldPale,C.brownM,{border:`2px solid ${C.gold}`,padding:"10px 22px",fontSize:13})}>🔄 Regenerate</button>
          <button onClick={reset} style={bStyle(`linear-gradient(135deg,${C.green},${C.greenL})`,undefined,{padding:"10px 26px",fontSize:13,boxShadow:`0 4px 16px rgba(74,122,90,0.28)`})}>🧸 New Session</button>
        </div>
      </div></W>
    );
  }

  return null;
}
