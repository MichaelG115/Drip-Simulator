import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceDot } from "recharts";

// ─── AFFILIATE LINKS ────────────────────────────────────────────────────────
// TODO: Replace these with your actual affiliate URLs after signing up
const AFFILIATE = {
  m1:     "https://m1.finance/rY3B2v1LRPXB",   // M1 Finance referral — replace with yours
  webull: "https://a.webull.com/8XjHsY",        // Webull referral — replace with yours
};

// ─── STOCKS ─────────────────────────────────────────────────────────────────
const ALL_STOCKS = [
  { ticker:"JPM",  name:"JPMorgan Chase",             sector:"Banking",       yield:2.00, appreciation:9  },
  { ticker:"XOM",  name:"Exxon Mobil",                sector:"Energy",        yield:2.47, appreciation:6  },
  { ticker:"V",    name:"Visa",                       sector:"Finance",       yield:0.83, appreciation:12 },
  { ticker:"JNJ",  name:"Johnson & Johnson",          sector:"Healthcare",    yield:2.17, appreciation:6  },
  { ticker:"MA",   name:"Mastercard",                 sector:"Finance",       yield:0.65, appreciation:13 },
  { ticker:"COST", name:"Costco Wholesale",           sector:"Retail",        yield:0.53, appreciation:11 },
  { ticker:"CVX",  name:"Chevron",                    sector:"Energy",        yield:3.37, appreciation:6  },
  { ticker:"ABBV", name:"AbbVie",                     sector:"Healthcare",    yield:3.25, appreciation:7  },
  { ticker:"BAC",  name:"Bank of America",            sector:"Banking",       yield:2.26, appreciation:8  },
  { ticker:"CAT",  name:"Caterpillar",                sector:"Industrial",    yield:0.83, appreciation:9  },
  { ticker:"PG",   name:"Procter & Gamble",           sector:"Consumer",      yield:2.94, appreciation:7  },
  { ticker:"HD",   name:"Home Depot",                 sector:"Retail",        yield:2.78, appreciation:8  },
  { ticker:"KO",   name:"Coca-Cola",                  sector:"Consumer",      yield:2.74, appreciation:6  },
  { ticker:"CSCO", name:"Cisco Systems",              sector:"Tech",          yield:2.02, appreciation:6  },
  { ticker:"GE",   name:"GE Aerospace",               sector:"Industrial",    yield:0.52, appreciation:10 },
  { ticker:"MRK",  name:"Merck & Co",                 sector:"Healthcare",    yield:2.78, appreciation:6  },
  { ticker:"RTX",  name:"RTX Corporation",            sector:"Defense",       yield:1.39, appreciation:8  },
  { ticker:"MS",   name:"Morgan Stanley",             sector:"Finance",       yield:2.37, appreciation:9  },
  { ticker:"PM",   name:"Philip Morris Intl",         sector:"Consumer",      yield:3.48, appreciation:5  },
  { ticker:"GS",   name:"Goldman Sachs",              sector:"Finance",       yield:1.84, appreciation:10 },
  { ticker:"WFC",  name:"Wells Fargo",                sector:"Banking",       yield:2.18, appreciation:8  },
  { ticker:"UNH",  name:"UnitedHealth Group",         sector:"Healthcare",    yield:3.27, appreciation:8  },
  { ticker:"TMUS", name:"T-Mobile US",                sector:"Telecom",       yield:1.86, appreciation:9  },
  { ticker:"LIN",  name:"Linde PLC",                  sector:"Chemicals",     yield:1.24, appreciation:8  },
  { ticker:"IBM",  name:"IBM",                        sector:"Tech",          yield:2.78, appreciation:5  },
  { ticker:"MCD",  name:"McDonald's",                 sector:"Consumer",      yield:2.33, appreciation:7  },
  { ticker:"VZ",   name:"Verizon",                    sector:"Telecom",       yield:5.49, appreciation:3  },
  { ticker:"PEP",  name:"PepsiCo",                    sector:"Consumer",      yield:3.75, appreciation:6  },
  { ticker:"AXP",  name:"American Express",           sector:"Finance",       yield:1.14, appreciation:11 },
  { ticker:"T",    name:"AT&T",                       sector:"Telecom",       yield:3.85, appreciation:3  },
  { ticker:"C",    name:"Citigroup",                  sector:"Banking",       yield:2.06, appreciation:7  },
  { ticker:"AMGN", name:"Amgen",                      sector:"Healthcare",    yield:2.77, appreciation:6  },
  { ticker:"NEE",  name:"NextEra Energy",             sector:"Utilities",     yield:2.55, appreciation:7  },
  { ticker:"ABT",  name:"Abbott Laboratories",        sector:"Healthcare",    yield:2.33, appreciation:8  },
  { ticker:"TXN",  name:"Texas Instruments",          sector:"Tech",          yield:2.83, appreciation:7  },
  { ticker:"TJX",  name:"TJX Companies",              sector:"Retail",        yield:1.06, appreciation:9  },
  { ticker:"GILD", name:"Gilead Sciences",            sector:"Healthcare",    yield:2.31, appreciation:6  },
  { ticker:"DIS",  name:"Walt Disney",                sector:"Consumer",      yield:1.56, appreciation:7  },
  { ticker:"CRM",  name:"Salesforce",                 sector:"Tech",          yield:0.93, appreciation:10 },
  { ticker:"SCHW", name:"Charles Schwab",             sector:"Finance",       yield:1.19, appreciation:9  },
  { ticker:"COP",  name:"ConocoPhillips",             sector:"Energy",        yield:2.51, appreciation:6  },
  { ticker:"ADI",  name:"Analog Devices",             sector:"Tech",          yield:1.26, appreciation:9  },
  { ticker:"DE",   name:"Deere & Company",            sector:"Industrial",    yield:1.12, appreciation:8  },
  { ticker:"PFE",  name:"Pfizer",                     sector:"Healthcare",    yield:6.30, appreciation:3  },
  { ticker:"BLK",  name:"BlackRock",                  sector:"Finance",       yield:2.18, appreciation:9  },
  { ticker:"ETN",  name:"Eaton Corporation",          sector:"Industrial",    yield:1.13, appreciation:9  },
  { ticker:"LMT",  name:"Lockheed Martin",            sector:"Defense",       yield:2.16, appreciation:7  },
  { ticker:"HON",  name:"Honeywell",                  sector:"Industrial",    yield:2.06, appreciation:7  },
  { ticker:"UNP",  name:"Union Pacific",              sector:"Industrial",    yield:2.27, appreciation:7  },
  { ticker:"QCOM", name:"Qualcomm",                   sector:"Tech",          yield:2.73, appreciation:7  },
  { ticker:"WELL", name:"Welltower",                  sector:"REIT",          yield:1.47, appreciation:7  },
  { ticker:"DHR",  name:"Danaher",                    sector:"Healthcare",    yield:0.73, appreciation:9  },
  { ticker:"LOW",  name:"Lowe's Companies",           sector:"Retail",        yield:2.03, appreciation:8  },
  { ticker:"ACN",  name:"Accenture",                  sector:"Tech",          yield:3.31, appreciation:8  },
  { ticker:"CB",   name:"Chubb",                      sector:"Insurance",     yield:1.20, appreciation:8  },
  { ticker:"SYK",  name:"Stryker",                    sector:"Healthcare",    yield:1.05, appreciation:9  },
  { ticker:"PLD",  name:"Prologis",                   sector:"REIT",          yield:3.15, appreciation:7  },
  { ticker:"BMY",  name:"Bristol-Myers Squibb",       sector:"Healthcare",    yield:4.24, appreciation:5  },
  { ticker:"INTU", name:"Intuit",                     sector:"Tech",          yield:1.09, appreciation:9  },
  { ticker:"COF",  name:"Capital One Financial",      sector:"Banking",       yield:1.51, appreciation:9  },
  { ticker:"MDT",  name:"Medtronic",                  sector:"Healthcare",    yield:3.23, appreciation:6  },
  { ticker:"CME",  name:"CME Group",                  sector:"Finance",       yield:1.72, appreciation:8  },
  { ticker:"MO",   name:"Altria Group",               sector:"Consumer",      yield:6.59, appreciation:4  },
  { ticker:"SO",   name:"Southern Company",           sector:"Utilities",     yield:3.13, appreciation:5  },
  { ticker:"SBUX", name:"Starbucks",                  sector:"Consumer",      yield:2.65, appreciation:7  },
  { ticker:"CMCSA",name:"Comcast",                    sector:"Telecom",       yield:4.59, appreciation:6  },
  { ticker:"DUK",  name:"Duke Energy",                sector:"Utilities",     yield:3.31, appreciation:5  },
  { ticker:"NOC",  name:"Northrop Grumman",           sector:"Defense",       yield:1.34, appreciation:7  },
  { ticker:"GD",   name:"General Dynamics",           sector:"Defense",       yield:1.73, appreciation:7  },
  { ticker:"CVS",  name:"CVS Health",                 sector:"Healthcare",    yield:3.69, appreciation:5  },
  { ticker:"WM",   name:"Waste Management",           sector:"Industrial",    yield:1.52, appreciation:8  },
  { ticker:"WMB",  name:"Williams Companies",         sector:"Energy",        yield:2.74, appreciation:6  },
  { ticker:"FDX",  name:"FedEx",                      sector:"Industrial",    yield:1.62, appreciation:7  },
  { ticker:"UPS",  name:"United Parcel Service",      sector:"Industrial",    yield:6.67, appreciation:5  },
  { ticker:"PNC",  name:"PNC Financial",              sector:"Banking",       yield:3.25, appreciation:7  },
  { ticker:"ADP",  name:"Automatic Data Processing",  sector:"Tech",          yield:3.21, appreciation:8  },
  { ticker:"USB",  name:"US Bancorp",                 sector:"Banking",       yield:3.97, appreciation:6  },
  { ticker:"BX",   name:"Blackstone",                 sector:"Finance",       yield:4.37, appreciation:8  },
  { ticker:"NKE",  name:"Nike",                       sector:"Consumer",      yield:3.06, appreciation:7  },
  { ticker:"MMM",  name:"3M Company",                 sector:"Industrial",    yield:2.01, appreciation:6  },
  { ticker:"SLB",  name:"Schlumberger",               sector:"Energy",        yield:2.22, appreciation:6  },
  { ticker:"AMT",  name:"American Tower",             sector:"REIT",          yield:4.12, appreciation:7  },
  { ticker:"EOG",  name:"EOG Resources",              sector:"Energy",        yield:2.82, appreciation:6  },
  { ticker:"ITW",  name:"Illinois Tool Works",        sector:"Industrial",    yield:2.38, appreciation:8  },
  { ticker:"KMI",  name:"Kinder Morgan",              sector:"Energy",        yield:3.44, appreciation:5  },
  { ticker:"MDLZ", name:"Mondelez International",     sector:"Consumer",      yield:3.43, appreciation:7  },
  { ticker:"EMR",  name:"Emerson Electric",           sector:"Industrial",    yield:1.65, appreciation:7  },
  { ticker:"PSX",  name:"Phillips 66",                sector:"Energy",        yield:2.69, appreciation:5  },
  { ticker:"CI",   name:"Cigna Group",                sector:"Healthcare",    yield:2.25, appreciation:7  },
  { ticker:"CTAS", name:"Cintas",                     sector:"Industrial",    yield:0.98, appreciation:10 },
  { ticker:"AEP",  name:"American Electric Power",    sector:"Utilities",     yield:2.93, appreciation:5  },
  { ticker:"CL",   name:"Colgate-Palmolive",          sector:"Consumer",      yield:2.44, appreciation:6  },
  { ticker:"ELV",  name:"Elevance Health",            sector:"Healthcare",    yield:2.31, appreciation:8  },
  { ticker:"APD",  name:"Air Products & Chemicals",   sector:"Chemicals",     yield:2.48, appreciation:7  },
  { ticker:"NSC",  name:"Norfolk Southern",           sector:"Industrial",    yield:1.91, appreciation:7  },
  { ticker:"TRV",  name:"Travelers Companies",        sector:"Insurance",     yield:1.51, appreciation:8  },
  { ticker:"SRE",  name:"Sempra",                     sector:"Utilities",     yield:2.72, appreciation:5  },
  { ticker:"OXY",  name:"Occidental Petroleum",       sector:"Energy",        yield:1.58, appreciation:6  },
  { ticker:"DLR",  name:"Digital Realty Trust",       sector:"REIT",          yield:2.77, appreciation:7  },
  { ticker:"SPG",  name:"Simon Property Group",       sector:"REIT",          yield:4.76, appreciation:6  },
  { ticker:"OKE",  name:"ONEOK",                      sector:"Energy",        yield:4.52, appreciation:5  },
  { ticker:"TFC",  name:"Truist Financial",           sector:"Banking",       yield:4.58, appreciation:6  },
  { ticker:"O",    name:"Realty Income",              sector:"REIT",          yield:5.38, appreciation:5  },
  { ticker:"AFL",  name:"Aflac",                      sector:"Insurance",     yield:2.19, appreciation:8  },
  { ticker:"D",    name:"Dominion Energy",            sector:"Utilities",     yield:4.40, appreciation:5  },
  { ticker:"TGT",  name:"Target",                     sector:"Retail",        yield:3.92, appreciation:7  },
  { ticker:"EXC",  name:"Exelon",                     sector:"Utilities",     yield:3.40, appreciation:5  },
  { ticker:"XEL",  name:"Xcel Energy",                sector:"Utilities",     yield:2.96, appreciation:5  },
  { ticker:"PSA",  name:"Public Storage",             sector:"REIT",          yield:4.48, appreciation:6  },
  { ticker:"F",    name:"Ford Motor",                 sector:"Auto",          yield:5.14, appreciation:4  },
  { ticker:"MET",  name:"MetLife",                    sector:"Insurance",     yield:3.22, appreciation:7  },
  { ticker:"BDX",  name:"Becton Dickinson",           sector:"Healthcare",    yield:2.64, appreciation:6  },
  { ticker:"KR",   name:"Kroger",                     sector:"Retail",        yield:1.99, appreciation:7  },
  { ticker:"HSY",  name:"Hershey",                    sector:"Consumer",      yield:2.56, appreciation:6  },
  { ticker:"FITB", name:"Fifth Third Bancorp",        sector:"Banking",       yield:3.43, appreciation:7  },
  { ticker:"AIG",  name:"American Intl Group",        sector:"Insurance",     yield:2.39, appreciation:7  },
  { ticker:"PEG",  name:"Public Service Enterprise",  sector:"Utilities",     yield:3.16, appreciation:5  },
  { ticker:"ED",   name:"Consolidated Edison",        sector:"Utilities",     yield:3.12, appreciation:4  },
  { ticker:"SYY",  name:"Sysco",                      sector:"Consumer",      yield:2.61, appreciation:6  },
  { ticker:"WMT",  name:"Walmart",                    sector:"Retail",        yield:0.80, appreciation:9  },
  { ticker:"MSFT", name:"Microsoft",                  sector:"Tech",          yield:0.96, appreciation:10 },
  { ticker:"AAPL", name:"Apple",                      sector:"Tech",          yield:0.41, appreciation:11 },
  { ticker:"AVGO", name:"Broadcom",                   sector:"Tech",          yield:0.78, appreciation:11 },
  { ticker:"NVDA", name:"NVIDIA",                     sector:"Tech",          yield:0.02, appreciation:15 },
];

const FEATURED = [
  { ticker:"KO",   label:"Coca-Cola",        tag:"60yr streak"  },
  { ticker:"PEP",  label:"PepsiCo",          tag:"52yr streak"  },
  { ticker:"JNJ",  label:"J&J",              tag:"62yr streak"  },
  { ticker:"PG",   label:"Procter & Gamble", tag:"68yr streak"  },
  { ticker:"MS",   label:"Morgan Stanley",   tag:"Wall St icon" },
  { ticker:"JPM",  label:"JPMorgan",         tag:"Top bank"     },
  { ticker:"MCD",  label:"McDonald's",       tag:"47yr streak"  },
  { ticker:"XOM",  label:"ExxonMobil",       tag:"Energy giant" },
  { ticker:"CVX",  label:"Chevron",          tag:"36yr streak"  },
  { ticker:"ABBV", label:"AbbVie",           tag:"High yield"   },
  { ticker:"VZ",   label:"Verizon",          tag:"5.49% yield"  },
  { ticker:"O",    label:"Realty Income",    tag:"Monthly divs" },
];

const SECTOR_COLORS = {
  Tech:"#60a5fa", Banking:"#34d399", Finance:"#a78bfa", Healthcare:"#f472b6",
  Energy:"#fb923c", Consumer:"#fbbf24", Industrial:"#94a3b8", Defense:"#c084fc",
  Utilities:"#4ade80", REIT:"#f87171", Telecom:"#38bdf8", Insurance:"#e879f9",
  Chemicals:"#86efac", Materials:"#fcd34d", Retail:"#67e8f9", Travel:"#fdba74",
  Auto:"#a3e635", Construction:"#d4d4d8"
};

const fmt     = (n) => n>=1_000_000?`$${(n/1_000_000).toFixed(2)}M`:n>=1_000?`$${(n/1_000).toFixed(1)}K`:`$${Math.round(n)}`;
const fmtFull = (n) => `$${Math.round(n).toLocaleString()}`;

// ─── URL PARAMS ──────────────────────────────────────────────────────────────
function readParams() {
  try {
    if (typeof window === "undefined" || !window.location?.search) return { ticker:"KO", start:5000, monthly:300, years:25, appreciation:null };
    const p = new URLSearchParams(window.location.search);
    const ticker = p.get("ticker") || "KO";
    const validTicker = ALL_STOCKS.find(s => s.ticker === ticker) ? ticker : "KO";
    return {
      ticker:       validTicker,
      start:        Math.max(500, parseInt(p.get("start"))   || 5000),
      monthly:      Math.max(0,   parseInt(p.get("monthly")) || 300),
      years:        Math.min(40, Math.max(5, parseInt(p.get("years")) || 25)),
      appreciation: p.get("appr") ? parseFloat(p.get("appr")) : null,
    };
  } catch { return { ticker:"KO", start:5000, monthly:300, years:25, appreciation:null }; }
}

function buildShareURL(ticker, start, monthly, years, appr, baseAppr) {
  try {
    const base = window.location.href.split("?")[0];
    const p = new URLSearchParams({ ticker, start, monthly, years });
    if (appr !== null && appr !== baseAppr) p.set("appr", appr);
    return `${base}?${p.toString()}`;
  } catch { return window.location.href; }
}

// ─── SIMULATION ──────────────────────────────────────────────────────────────
function runSim({ start, monthly, yieldPct, appreciation, years }) {
  const POINTS = 80, step = years / POINTS;
  const milestones = [50000,100000,250000,500000,1000000,2000000,5000000];
  const milestoneHits = {};
  let snowballYear = null;
  let sharePrice = start / 1000, dripShares = 1000, noDripShares = 1000, totalContrib = start;
  const data = [];
  for (let i = 0; i <= POINTS; i++) {
    const yr = parseFloat((i * step).toFixed(3));
    const dripValue = dripShares * sharePrice, noDripValue = noDripShares * sharePrice;
    const annualDiv = dripValue * (yieldPct / 100);
    if (snowballYear===null && yr>0.5 && annualDiv >= monthly*12) snowballYear = Math.round(yr);
    milestones.forEach(m => { if (!milestoneHits[m] && dripValue>=m) milestoneHits[m]=Math.round(yr); });
    data.push({ yr:Math.round(yr*10)/10, drip:Math.round(dripValue), noDrip:Math.round(noDripValue), dividends:annualDiv });
    const pg = Math.pow(1+appreciation/100, step);
    const cs = (monthly*12*step)/sharePrice;
    const ds = (dripValue*(yieldPct/100)*step)/sharePrice;
    dripShares += cs+ds; noDripShares += cs; sharePrice *= pg; totalContrib += monthly*12*step;
  }
  const final = data[data.length-1];
  return { data, final, snowballYear, milestoneHits, totalContributed: start+monthly*12*years, dripBonus: final.drip-final.noDrip };
}

// ─── SHARE CARD (canvas) ─────────────────────────────────────────────────────
function drawShareCard({ canvas, stock, start, monthly, years, appreciation, final, dripBonus, snowballYear, sc }) {
  const W = 1200, H = 630;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  // background
  ctx.fillStyle = "#060612";
  ctx.fillRect(0, 0, W, H);

  // gradient overlay
  const grd = ctx.createRadialGradient(W/2, 0, 0, W/2, 0, 500);
  grd.addColorStop(0, "#12063330"); grd.addColorStop(1, "transparent");
  ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);

  // subtle grid lines
  ctx.strokeStyle = "rgba(255,255,255,0.03)"; ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,H); ctx.stroke(); }
  for (let y = 0; y < H; y += 80) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke(); }

  // top badge
  ctx.fillStyle = sc+"22";
  ctx.strokeStyle = sc+"44";
  ctx.lineWidth = 1;
  roundRect(ctx, W/2-90, 36, 180, 28, 14, true, true);
  ctx.fillStyle = sc; ctx.font = "bold 11px monospace"; ctx.textAlign = "center";
  ctx.fillText("◆ DRIP SIMULATOR", W/2, 55);

  // ticker chip
  ctx.fillStyle = sc+"22"; ctx.strokeStyle = sc+"55"; ctx.lineWidth = 2;
  roundRect(ctx, 70, 90, 100, 52, 10, true, true);
  ctx.fillStyle = sc; ctx.font = "bold 18px monospace"; ctx.textAlign = "center";
  ctx.fillText(stock.ticker, 120, 122);

  // stock name
  ctx.fillStyle = "#ffffff"; ctx.font = "600 22px sans-serif"; ctx.textAlign = "left";
  ctx.fillText(stock.name, 190, 112);
  ctx.fillStyle = sc; ctx.font = "bold 14px monospace";
  ctx.fillText(`${stock.yield.toFixed(2)}% yield  ·  ${stock.sector}`, 190, 135);

  // big number
  ctx.fillStyle = sc; ctx.font = "bold 92px serif"; ctx.textAlign = "center";
  ctx.shadowColor = sc; ctx.shadowBlur = 40;
  ctx.fillText(fmt(final.drip), W/2, 290);
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#666"; ctx.font = "16px monospace"; ctx.textAlign = "center";
  ctx.fillText(`WITH DRIP IN ${years} YEARS`, W/2, 320);

  // stat boxes
  const stats = [
    { label:"INVESTED",       val:fmtFull(start + monthly*12*years), color:"#a1a1aa" },
    { label:"DRIP ADVANTAGE", val:`+${fmtFull(dripBonus)}`,         color:"#FFD166" },
    { label:"MONTHLY DIVS",   val:fmtFull(final.dividends/12)+"/mo", color:sc },
  ];
  stats.forEach((s, i) => {
    const bx = 70 + i * 370, by = 370, bw = 340, bh = 100;
    ctx.fillStyle = "rgba(255,255,255,0.04)"; ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.lineWidth = 1;
    roundRect(ctx, bx, by, bw, bh, 12, true, true);
    ctx.fillStyle = "#444"; ctx.font = "11px monospace"; ctx.textAlign = "center";
    ctx.fillText(s.label, bx+bw/2, by+28);
    ctx.fillStyle = s.color; ctx.font = "bold 28px monospace";
    ctx.fillText(s.val, bx+bw/2, by+68);
  });

  if (snowballYear) {
    ctx.fillStyle = "#FFD16633"; ctx.strokeStyle = "#FFD16666"; ctx.lineWidth = 1;
    roundRect(ctx, W/2-220, 495, 440, 34, 17, true, true);
    ctx.fillStyle = "#FFD166"; ctx.font = "bold 13px monospace"; ctx.textAlign = "center";
    ctx.fillText(`⚡ DIVIDENDS BEAT YOUR CONTRIBUTIONS AT YEAR ${snowballYear}`, W/2, 517);
  }

  // params line
  ctx.fillStyle = "#333"; ctx.font = "12px monospace"; ctx.textAlign = "center";
  ctx.fillText(`$${start.toLocaleString()} start · $${monthly}/mo · ${stock.appreciation}%/yr appreciation`, W/2, 560);

  // watermark
  ctx.fillStyle = "#222"; ctx.font = "11px monospace"; ctx.textAlign = "right";
  ctx.fillText("dripsimulator.app · not financial advice · simulated returns", W-40, H-20);
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x+r, y);
  ctx.lineTo(x+w-r, y); ctx.quadraticCurveTo(x+w, y, x+w, y+r);
  ctx.lineTo(x+w, y+h-r); ctx.quadraticCurveTo(x+w, y+h, x+w-r, y+h);
  ctx.lineTo(x+r, y+h); ctx.quadraticCurveTo(x, y+h, x, y+h-r);
  ctx.lineTo(x, y+r); ctx.quadraticCurveTo(x, y, x+r, y);
  ctx.closePath();
  if (fill) ctx.fill(); if (stroke) ctx.stroke();
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, sc }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  if (!d) return null;
  return (
    <div style={{ background:"rgba(6,6,18,0.98)", border:"1px solid #1a1a30", borderRadius:"12px", padding:"13px 17px", fontFamily:"'DM Sans',sans-serif", minWidth:"185px" }}>
      <div style={{ color:"#94a3b8", fontSize:"9px", letterSpacing:"0.14em", marginBottom:"9px", fontFamily:"'DM Mono',monospace" }}>YEAR {d.yr}</div>
      <div style={{ color:sc, fontSize:"18px", fontWeight:"700", marginBottom:"2px" }}>{fmtFull(d.drip)}</div>
      <div style={{ color:"#94a3b8", fontSize:"10px", marginBottom:"8px" }}>with DRIP</div>
      <div style={{ color:"#a1a1aa", fontSize:"14px", fontWeight:"600", marginBottom:"2px" }}>{fmtFull(d.noDrip)}</div>
      <div style={{ color:"#94a3b8", fontSize:"10px", marginBottom:"7px" }}>without DRIP</div>
      <div style={{ color:"#FFD166", fontSize:"11px", fontWeight:"600" }}>+{fmtFull(d.drip-d.noDrip)} DRIP advantage</div>
    </div>
  );
};

const Slider = ({ label, value, display, onChange, min, max, step, color }) => {
  const pct = Math.max(0, Math.min(100, ((value-min)/(max-min))*100));
  return (
    <div style={{ marginBottom:"18px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
        <span style={{ fontSize:"10px", letterSpacing:"0.11em", textTransform:"uppercase", color:"#6b7280", fontFamily:"'DM Mono',monospace" }}>{label}</span>
        <span style={{ fontSize:"13px", fontWeight:"700", color, fontFamily:"'DM Mono',monospace" }}>{display}</span>
      </div>
      <div style={{ position:"relative", height:"3px", background:"#10101e", borderRadius:"2px" }}>
        <div style={{ position:"absolute", left:0, width:`${pct}%`, height:"100%", background:`linear-gradient(90deg,${color}55,${color})`, borderRadius:"2px" }}/>
        <input type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(parseFloat(e.target.value))}
          style={{ position:"absolute", top:"50%", transform:"translateY(-50%)", width:"100%", opacity:0, cursor:"pointer", height:"22px", margin:0 }}/>
        <div style={{ position:"absolute", top:"50%", left:`${pct}%`, transform:"translate(-50%,-50%)", width:"12px", height:"12px", borderRadius:"50%", background:color, boxShadow:`0 0 8px ${color}aa`, border:"2px solid #060612", pointerEvents:"none" }}/>
      </div>
    </div>
  );
};

// DRIP explainer — fixed-position overlay so it never gets clipped
const DripExplainer = () => {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);

  // Close on any outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (btnRef.current && !btnRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => setOpen(o => !o)}
        onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
        onMouseLeave={e => e.currentTarget.style.background = open ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)"}
        style={{
          background: open ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
          border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:"999px",
          padding:"6px 16px",
          fontSize:"11px",
          color:"#a1a1aa",
          cursor:"pointer",
          fontFamily:"'DM Mono',monospace",
          letterSpacing:"0.06em",
          display:"flex",
          alignItems:"center",
          gap:"6px",
          transition:"all .15s ease",
        }}>
        <span style={{ fontSize:"13px" }}>?</span>
        What is DRIP?
        <span style={{ fontSize:"10px", opacity:.5, marginLeft:"2px" }}>{open ? "▲" : "▼"}</span>
      </button>

      {/* Rendered at body level via fixed positioning — never clipped */}
      {open && (
        <div
          onClick={e => e.stopPropagation()}
          style={{
            position:"fixed",
            top:"50%",
            left:"50%",
            transform:"translate(-50%,-50%)",
            zIndex:200,
            width:"min(340px, 90vw)",
            background:"linear-gradient(145deg,#0e0e22,#0a0a18)",
            border:"1px solid rgba(125,249,166,0.2)",
            borderRadius:"18px",
            padding:"22px",
            boxShadow:"0 30px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(125,249,166,0.05)",
          }}>
          {/* Header */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
            <div style={{ fontSize:"15px", fontWeight:"700", color:"#fff" }}>What is DRIP?</div>
            <button onClick={() => setOpen(false)}
              style={{ background:"none", border:"none", color:"#555", cursor:"pointer", fontSize:"18px", lineHeight:1, padding:"0 0 0 8px" }}>✕</button>
          </div>

          {/* Definition */}
          <div style={{ fontSize:"12px", color:"#a1a1aa", lineHeight:1.75, marginBottom:"14px" }}>
            <span style={{ color:"#7DF9A6", fontWeight:"700" }}>DRIP</span> stands for{" "}
            <span style={{ color:"#fff", fontWeight:"600" }}>Dividend ReInvestment Plan.</span>
            {" "}Instead of receiving your dividends as cash, they automatically buy more shares of the same stock.
          </div>

          {/* Example box */}
          <div style={{ background:"rgba(125,249,166,0.06)", border:"1px solid rgba(125,249,166,0.15)", borderRadius:"12px", padding:"14px", marginBottom:"14px" }}>
            <div style={{ fontSize:"10px", color:"#7DF9A6", fontWeight:"700", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:"8px" }}>📈 Simple Example</div>
            <div style={{ fontSize:"11px", color:"#a1a1aa", lineHeight:1.75 }}>
              You own <span style={{ color:"#fff" }}>100 shares of KO</span> at $68/share.<br/>
              KO pays a <span style={{ color:"#fff" }}>$1.87/share dividend</span> = <span style={{ color:"#FFD166" }}>$187 total.</span><br/><br/>
              <span style={{ color:"#888" }}>❌ Without DRIP:</span> $187 cash in your pocket.<br/>
              <span style={{ color:"#7DF9A6" }}>✓ With DRIP:</span> $187 buys ~2.75 more shares.<br/><br/>
              Next dividend you earn on <span style={{ color:"#fff" }}>102.75 shares</span> instead of 100. That's the snowball.
            </div>
          </div>

          {/* Footer note */}
          <div style={{ fontSize:"11px", color:"#555", lineHeight:1.6, marginBottom:"14px" }}>
            M1 Finance, Fidelity, and Schwab all offer free DRIP. You toggle it on once and it runs automatically forever.
          </div>

          <button onClick={() => setOpen(false)}
            style={{ width:"100%", background:"rgba(125,249,166,0.1)", border:"1px solid rgba(125,249,166,0.2)", borderRadius:"9px", padding:"9px 12px", fontSize:"11px", color:"#7DF9A6", cursor:"pointer", fontFamily:"'DM Mono',monospace", fontWeight:"600", letterSpacing:"0.06em" }}>
            Got it ✓
          </button>
        </div>
      )}

      {/* Backdrop so clicking outside closes it */}
      {open && (
        <div onClick={() => setOpen(false)}
          style={{ position:"fixed", inset:0, zIndex:199, background:"rgba(0,0,0,0.5)" }}/>
      )}
    </>
  );
};

function useEntrance() {
  const [v, setV] = useState(false);
  useEffect(() => { const t = setTimeout(() => setV(true), 80); return () => clearTimeout(t); }, []);
  return v;
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function DRIPSim() {
  const init = useMemo(() => readParams(), []);

  const [selectedTicker, setSelected]   = useState(init.ticker);
  const [start,   setStart]             = useState(init.start);
  const [monthly, setMonthly]           = useState(init.monthly);
  const [years,   setYears]             = useState(init.years);
  const [search,  setSearch]            = useState("");
  const [showPicker, setShowPicker]     = useState(false);
  const [sortBy,  setSortBy]            = useState("yield");
  const [customAppreciation, setCustomAppreciation] = useState(init.appreciation);
  const [shareMsg, setShareMsg]         = useState(""); // "copied" | "downloading" | ""
  const [showShareCard, setShowShareCard] = useState(false);
  const canvasRef = useRef(null);
  const visible = useEntrance();

  const baseStock = ALL_STOCKS.find(s => s.ticker === selectedTicker) || ALL_STOCKS[0];
  const stock = { ...baseStock, appreciation: customAppreciation ?? baseStock.appreciation };
  const sc = SECTOR_COLORS[stock.sector] || "#7DF9A6";

  useEffect(() => { setCustomAppreciation(null); }, [selectedTicker]);

  // Sync URL params whenever inputs change (safe — no-ops in sandboxed envs)
  useEffect(() => {
    try {
      if (typeof window === "undefined" || !window.history?.replaceState) return;
      const p = new URLSearchParams({ ticker:selectedTicker, start, monthly, years });
      if (customAppreciation !== null && customAppreciation !== baseStock.appreciation) p.set("appr", customAppreciation);
      window.history.replaceState({}, "", `${window.location.pathname}?${p.toString()}`);
    } catch {}
  }, [selectedTicker, start, monthly, years, customAppreciation, baseStock.appreciation]);

  const sim = useMemo(() => runSim({ start, monthly, yieldPct:stock.yield, appreciation:stock.appreciation, years }),
    [start, monthly, stock.yield, stock.appreciation, years]);

  const { data, final, snowballYear, milestoneHits, totalContributed, dripBonus } = sim;
  const gains      = final.drip - totalContributed;
  const monthlyDiv = final.dividends / 12;
  const milestoneDots = Object.entries(milestoneHits).map(([val,yr]) => ({ val:parseInt(val), yr }));
  const maxVal = final.drip * 1.08, minVal = -(maxVal * 0.04);

  const filtered = [...ALL_STOCKS].filter(s =>
    s.ticker.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.sector.toLowerCase().includes(search.toLowerCase())
  ).sort((a,b) => sortBy==="yield"?b.yield-a.yield:sortBy==="ticker"?a.ticker.localeCompare(b.ticker):a.name.localeCompare(b.name));

  const pickStock = (ticker) => { setSelected(ticker); setShowPicker(false); setSearch(""); };
  // Memoized — prevents recharts getting a new component ref every render (causes tooltip flicker)
  const TooltipWithSc = useMemo(() => (props) => <CustomTooltip {...props} sc={sc}/>, [sc]);

  // ── Share handlers ──
  const copyURL = useCallback(() => {
    const url = buildShareURL(selectedTicker, start, monthly, years, customAppreciation, baseStock.appreciation);
    navigator.clipboard.writeText(url).then(() => {
      setShareMsg("copied"); setTimeout(() => setShareMsg(""), 2500);
    });
  }, [selectedTicker, start, monthly, years, customAppreciation, baseStock.appreciation]);

  const downloadCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawShareCard({ canvas, stock, start, monthly, years, appreciation:stock.appreciation, final, dripBonus, snowballYear, sc });
    const link = document.createElement("a");
    link.download = `drip-${stock.ticker}-${years}yr.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    setShareMsg("downloading"); setTimeout(() => setShareMsg(""), 2000);
  }, [stock, start, monthly, years, final, dripBonus, snowballYear, sc]);

  const previewCard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawShareCard({ canvas, stock, start, monthly, years, appreciation:stock.appreciation, final, dripBonus, snowballYear, sc });
    setShowShareCard(true);
  }, [stock, start, monthly, years, final, dripBonus, snowballYear, sc]);

  return (
    <div style={{ minHeight:"100vh", background:"#060612", color:"#fff", fontFamily:"'DM Sans',sans-serif",
      backgroundImage:"radial-gradient(ellipse 60% 35% at 50% 0%,#12063340,transparent)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,700;1,400&family=DM+Mono:wght@400;500;700&family=Cormorant+Garamond:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        input[type=range]{-webkit-appearance:none;appearance:none;background:transparent}
        input[type=text]{outline:none}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#1a1a30}
        .card{background:rgba(255,255,255,0.022);border:1px solid rgba(255,255,255,0.05);border-radius:16px}
        .srow{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:9px;cursor:pointer;border:1px solid transparent;transition:all .1s}
        .srow:hover{background:rgba(255,255,255,0.04);border-color:rgba(255,255,255,0.07)}
        .srow.active{border-color:rgba(125,249,166,0.3);background:rgba(125,249,166,0.05)}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .45s ease both}
        .s1{animation-delay:.04s}.s2{animation-delay:.1s}.s3{animation-delay:.17s}.s4{animation-delay:.24s}.s5{animation-delay:.31s}
        .overlay{position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:100;display:flex;align-items:center;justify-content:center;padding:14px}
        .modal{background:#0b0b1c;border:1px solid #1a1a2e;border-radius:18px;width:100%;max-width:520px;max-height:85vh;display:flex;flex-direction:column;overflow:hidden}
        .sorttab{padding:5px 12px;font-size:10px;font-family:'DM Mono',monospace;letter-spacing:.1em;border-radius:6px;border:1px solid transparent;cursor:pointer;transition:all .12s;color:#555;background:transparent}
        .sorttab.active{color:#fff;background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.1)}
        .pill{display:inline-flex;align-items:center;gap:5px;padding:4px 12px;border-radius:100px;font-size:10px;font-family:'DM Mono',monospace;font-weight:600}
        .fchip{display:flex;flex-direction:column;align-items:flex-start;padding:9px 12px;border-radius:10px;cursor:pointer;border:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03);transition:all .12s;gap:2px}
        .fchip:hover{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12);transform:translateY(-1px)}
        .fchip.active{border-color:rgba(125,249,166,0.4);background:rgba(125,249,166,0.06)}
        .sharebtn{display:flex;align-items:center;gap:7px;padding:10px 18px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .15s;border:none}
        .sharebtn:hover{transform:translateY(-1px)}
      `}</style>

      {/* Hidden canvas for share card generation */}
      <canvas ref={canvasRef} style={{ display:"none" }}/>

      {/* ── SHARE CARD PREVIEW MODAL ── */}
      {showShareCard && (
        <div className="overlay" onClick={() => setShowShareCard(false)}>
          <div style={{ background:"#0b0b1c", border:"1px solid #1a1a2e", borderRadius:"18px", padding:"20px", maxWidth:"640px", width:"100%" }} onClick={e=>e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" }}>
              <div style={{ fontSize:"13px", fontWeight:"700" }}>Your Share Card</div>
              <button onClick={()=>setShowShareCard(false)} style={{ background:"none", border:"none", color:"#6b7280", cursor:"pointer", fontSize:"18px" }}>✕</button>
            </div>
            <img src={canvasRef.current?.toDataURL("image/png")} alt="share card" style={{ width:"100%", borderRadius:"10px", border:"1px solid #1a1a2e" }}/>
            <div style={{ display:"flex", gap:"10px", marginTop:"14px" }}>
              <button className="sharebtn" onClick={downloadCard}
                style={{ background:sc, color:"#060612", flex:1 }}>
                ↓ Download PNG
              </button>
              <button className="sharebtn" onClick={copyURL}
                style={{ background:"rgba(255,255,255,0.06)", color:"#fff", border:"1px solid rgba(255,255,255,0.1)", flex:1 }}>
                {shareMsg==="copied" ? "✓ Copied!" : "🔗 Copy Link"}
              </button>
            </div>
            <div style={{ fontSize:"10px", color:"#4b5563", textAlign:"center", marginTop:"10px" }}>Post to Reddit r/dividends · r/Fire · r/personalfinance · Twitter/X</div>
          </div>
        </div>
      )}

      {/* ── STOCK PICKER MODAL ── */}
      {showPicker && (
        <div className="overlay" onClick={() => setShowPicker(false)}>
          <div className="modal" onClick={e=>e.stopPropagation()}>
            <div style={{ padding:"18px 18px 14px", borderBottom:"1px solid #131326", flexShrink:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"12px" }}>
                <div>
                  <div style={{ fontSize:"13px", fontWeight:"700" }}>S&P 500 Dividend Stocks</div>
                  <div style={{ fontSize:"9px", color:"#94a3b8", marginTop:"2px" }}>{ALL_STOCKS.length} stocks · yields as of Mar 25, 2026</div>
                </div>
                <button onClick={()=>setShowPicker(false)} style={{ background:"none", border:"none", color:"#6b7280", cursor:"pointer", fontSize:"18px", lineHeight:1 }}>✕</button>
              </div>
              <input type="text" placeholder="Search ticker, name, or sector…" value={search} onChange={e=>setSearch(e.target.value)}
                style={{ width:"100%", background:"rgba(255,255,255,0.04)", border:"1px solid #1a1a2e", borderRadius:"9px", padding:"9px 13px", color:"#fff", fontSize:"12px", fontFamily:"'DM Sans',sans-serif", marginBottom:"10px" }}/>
              <div style={{ display:"flex", gap:"6px" }}>
                {["yield","ticker","name"].map(s=>(
                  <button key={s} className={`sorttab${sortBy===s?" active":""}`} onClick={()=>setSortBy(s)}>
                    {s==="yield"?"↓ YIELD":s==="ticker"?"A-Z TICKER":"A-Z NAME"}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ overflowY:"auto", padding:"14px 16px 18px" }}>
              {!search && (
                <div style={{ marginBottom:"18px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"10px" }}>
                    <div style={{ fontSize:"9px", letterSpacing:"0.18em", color:"#FFD166", textTransform:"uppercase", fontFamily:"'DM Mono',monospace", fontWeight:"700" }}>⭐ Most Popular & Trusted</div>
                    <div style={{ flex:1, height:"1px", background:"rgba(255,209,102,0.12)" }}/>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"6px" }}>
                    {FEATURED.map(f => {
                      const s = ALL_STOCKS.find(x=>x.ticker===f.ticker); if (!s) return null;
                      const c = SECTOR_COLORS[s.sector]||"#7DF9A6";
                      return (
                        <div key={f.ticker} className={`fchip${selectedTicker===f.ticker?" active":""}`} onClick={()=>pickStock(f.ticker)}>
                          <div style={{ display:"flex", alignItems:"center", gap:"6px", width:"100%" }}>
                            <div style={{ width:"26px", height:"22px", borderRadius:"5px", background:`${c}18`, border:`1px solid ${c}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"7px", fontWeight:"700", color:c, fontFamily:"'DM Mono',monospace", flexShrink:0 }}>
                              {f.ticker.slice(0,4)}
                            </div>
                            <span style={{ fontSize:"11px", fontWeight:"600", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{f.label}</span>
                          </div>
                          <div style={{ display:"flex", justifyContent:"space-between", width:"100%", marginTop:"2px" }}>
                            <span style={{ fontSize:"9px", color:"#94a3b8" }}>{f.tag}</span>
                            <span style={{ fontSize:"10px", fontWeight:"700", color:c, fontFamily:"'DM Mono',monospace" }}>{s.yield.toFixed(2)}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {!search && <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"10px" }}><div style={{ fontSize:"9px", letterSpacing:"0.18em", color:"#94a3b8", textTransform:"uppercase", fontFamily:"'DM Mono',monospace" }}>All Dividend Stocks</div><div style={{ flex:1, height:"1px", background:"rgba(255,255,255,0.05)" }}/></div>}
              <div style={{ display:"flex", flexDirection:"column", gap:"3px" }}>
                {filtered.map(s => {
                  const c = SECTOR_COLORS[s.sector]||"#7DF9A6";
                  return (
                    <div key={s.ticker} className={`srow${s.ticker===selectedTicker?" active":""}`} onClick={()=>pickStock(s.ticker)}>
                      <div style={{ width:"36px", height:"30px", borderRadius:"7px", background:`${c}14`, border:`1px solid ${c}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"8px", fontWeight:"700", color:c, fontFamily:"'DM Mono',monospace", flexShrink:0 }}>{s.ticker.slice(0,4)}</div>
                      <div style={{ flex:1, minWidth:0 }}>
                        <div style={{ fontSize:"12px", fontWeight:"600", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{s.name}</div>
                        <div style={{ fontSize:"9px", color:"#94a3b8", marginTop:"1px" }}>{s.sector}</div>
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <div style={{ fontSize:"13px", fontWeight:"700", color:c, fontFamily:"'DM Mono',monospace" }}>{s.yield.toFixed(2)}%</div>
                        <div style={{ fontSize:"8px", color:"#4b5563" }}>yield</div>
                      </div>
                    </div>
                  );
                })}
                {filtered.length===0 && <div style={{ color:"#4b5563", fontSize:"12px", textAlign:"center", padding:"24px 0" }}>No results</div>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <div style={{ textAlign:"center", padding:"44px 20px 20px" }} className={visible?"fu":""}>
        <div style={{ display:"inline-block", background:"rgba(125,249,166,0.07)", border:"1px solid rgba(125,249,166,0.13)", borderRadius:"100px", padding:"4px 13px", fontSize:"9px", letterSpacing:"0.28em", color:"#7DF9A6", textTransform:"uppercase", marginBottom:"16px", fontFamily:"'DM Mono',monospace" }}>◆ DRIP SIMULATOR</div>
        <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(28px,6vw,56px)", fontWeight:"800", lineHeight:1.05, marginBottom:"10px" }}>
          Watch Your Money<br/><span style={{ color:"#7DF9A6", textShadow:"0 0 40px #7DF9A644" }}>Snowball.</span>
        </h1>
        <div style={{ display:"flex", justifyContent:"center", marginTop:"12px" }}>
          <DripExplainer/>
        </div>
      </div>

      <div style={{ maxWidth:"980px", margin:"0 auto", padding:"0 14px 60px", display:"flex", flexDirection:"column", gap:"14px" }}>

        {/* STOCK BAR */}
        <div className="card fu s1" style={{ padding:"14px 18px", display:"flex", alignItems:"center", gap:"12px", flexWrap:"wrap" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"11px", flex:1, minWidth:"180px" }}>
            <div style={{ width:"42px", height:"42px", borderRadius:"9px", background:`${sc}15`, border:`1px solid ${sc}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"9px", fontWeight:"700", color:sc, fontFamily:"'DM Mono',monospace", flexShrink:0 }}>
              {stock.ticker.slice(0,4)}
            </div>
            <div>
              <div style={{ fontSize:"14px", fontWeight:"700" }}>{stock.name}</div>
              <div style={{ display:"flex", gap:"8px", marginTop:"3px", flexWrap:"wrap", alignItems:"center" }}>
                <span className="pill" style={{ background:`${sc}14`, color:sc }}>{stock.yield.toFixed(2)}% yield</span>
                <span style={{ fontSize:"10px", color:"#4b5563" }}>{stock.sector}</span>
              </div>
            </div>
          </div>
          <button onClick={()=>setShowPicker(true)}
            style={{ background:`${sc}14`, color:sc, border:`1px solid ${sc}28`, borderRadius:"9px", padding:"9px 16px", fontSize:"11px", fontWeight:"700", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", whiteSpace:"nowrap" }}>
            Change Stock ↓
          </button>
        </div>

        {/* BIG NUMBER */}
        <div className="fu s2" style={{ textAlign:"center", padding:"20px 16px 14px" }}>
          <div style={{ color:"#4b5563", fontSize:"9px", letterSpacing:"0.22em", textTransform:"uppercase", marginBottom:"9px", fontFamily:"'DM Mono',monospace" }}>With DRIP in {years} years</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:"800", fontSize:"clamp(44px,11vw,92px)", color:sc, lineHeight:1, textShadow:`0 0 70px ${sc}30` }}>
            {fmt(final.drip)}
          </div>
          <div style={{ display:"flex", justifyContent:"center", gap:"6px", marginTop:"11px", flexWrap:"wrap" }}>
            {snowballYear && (
              <span className="pill" style={{ background:"rgba(255,209,102,0.1)", border:"1px solid rgba(255,209,102,0.2)", color:"#FFD166" }}>
                ⚡ Dividends beat contributions at yr {snowballYear}
              </span>
            )}
            <span className="pill" style={{ background:`${sc}10`, border:`1px solid ${sc}20`, color:sc }}>
              {fmtFull(monthlyDiv)}/mo in dividends
            </span>
          </div>
        </div>

        {/* STATS */}
        <div className="fu s3" style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"8px" }}>
          {[
            { label:"You Put In",     val:fmtFull(totalContributed), color:"#666",    note:"total invested" },
            { label:"DRIP Advantage", val:`+${fmtFull(dripBonus)}`,  color:"#FFD166", note:"vs no reinvestment" },
            { label:"Total Gains",    val:fmtFull(gains),            color:sc,        note:"above contributions" },
          ].map((s,i)=>(
            <div key={i} className="card" style={{ padding:"13px 11px", textAlign:"center" }}>
              <div style={{ fontSize:"8px", letterSpacing:"0.14em", color:"#4b5563", textTransform:"uppercase", fontFamily:"'DM Mono',monospace", marginBottom:"5px" }}>{s.label}</div>
              <div style={{ fontSize:"clamp(11px,2vw,16px)", fontWeight:"700", color:s.color, fontFamily:"'DM Mono',monospace" }}>{s.val}</div>
              <div style={{ fontSize:"8px", color:"#6b7280", marginTop:"3px" }}>{s.note}</div>
            </div>
          ))}
        </div>

        {/* CHART */}
        <div className="card fu s4" style={{ padding:"20px 6px 10px" }}>
          <div style={{ paddingLeft:"18px", marginBottom:"14px", display:"flex", justifyContent:"space-between", paddingRight:"18px", alignItems:"center", flexWrap:"wrap", gap:"6px" }}>
            <div style={{ fontSize:"9px", letterSpacing:"0.15em", color:"#4b5563", textTransform:"uppercase", fontFamily:"'DM Mono',monospace" }}>Growth Curve</div>
            <div style={{ display:"flex", gap:"16px" }}>
              {[[sc,"With DRIP"],["#3a3a5a","Without DRIP"]].map(([c,l])=>(
                <div key={l} style={{ display:"flex", alignItems:"center", gap:"5px", fontSize:"9px", color:"#6b7280" }}>
                  <div style={{ width:"14px", height:"2px", background:c, borderRadius:"1px" }}/>{l}
                </div>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data} margin={{ top:12, right:18, bottom:0, left:0 }}>
              <defs>
                <linearGradient id="gD" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={sc} stopOpacity={0.28}/>
                  <stop offset="75%" stopColor={sc} stopOpacity={0.08}/>
                  <stop offset="100%" stopColor={sc} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gN" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3a3a5a" stopOpacity={0.22}/>
                  <stop offset="100%" stopColor="#3a3a5a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="yr" stroke="transparent" tick={{ fill:"#333", fontSize:8, fontFamily:"'DM Mono',monospace" }} tickLine={false} axisLine={false}/>
              <YAxis stroke="transparent" tick={{ fill:"#333", fontSize:8, fontFamily:"'DM Mono',monospace" }} tickLine={false} axisLine={false}
                domain={[minVal,maxVal]} tickFormatter={v=>v<=0?"":v>=1e6?`${(v/1e6).toFixed(1)}M`:v>=1e3?`${(v/1e3).toFixed(0)}K`:v} width={42}/>
              <Tooltip content={TooltipWithSc} cursor={{ stroke:"#1e1e36", strokeWidth:1 }}/>
              {milestoneDots.map(({val,yr})=>(
                <ReferenceDot key={val} x={yr} y={val} r={3} fill={sc} stroke="#060612" strokeWidth={2}
                  label={{ value:fmt(val), position:"top", fill:sc, fontSize:8, fontFamily:"'DM Mono',monospace" }}/>
              ))}
              <Area type="monotone" dataKey="noDrip" stroke="#3a3a5a" strokeWidth={1.8} fill="url(#gN)" dot={false} strokeDasharray="5 3"/>
              <Area type="monotone" dataKey="drip"   stroke={sc}      strokeWidth={3}   fill="url(#gD)" dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* CONTROLS */}
        <div className="fu s5" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
          <div className="card" style={{ padding:"22px 20px" }}>
            <div style={{ fontSize:"9px", letterSpacing:"0.14em", color:"#4b5563", textTransform:"uppercase", fontFamily:"'DM Mono',monospace", marginBottom:"18px" }}>Your Numbers</div>
            <Slider label="Starting Amount"      value={start}   display={`$${start.toLocaleString()}`} onChange={setStart}   min={500}  max={150000} step={500} color={sc}/>
            <Slider label="Monthly Contribution" value={monthly} display={`$${monthly}/mo`}             onChange={setMonthly} min={0}    max={5000}   step={50}  color={sc}/>
            <Slider label="Time Horizon"         value={years}   display={`${years} yrs`}              onChange={setYears}   min={5}    max={40}     step={1}   color={sc}/>
          </div>
          <div className="card" style={{ padding:"22px 20px" }}>
            <div style={{ fontSize:"9px", letterSpacing:"0.14em", color:"#4b5563", textTransform:"uppercase", fontFamily:"'DM Mono',monospace", marginBottom:"4px" }}>Stock Assumption</div>
            <div style={{ fontSize:"9px", color:"#6b7280", marginBottom:"20px" }}>Pre-filled from {stock.ticker} · drag to adjust</div>
            <Slider label="Stock Price Appreciation" value={stock.appreciation} display={`${stock.appreciation.toFixed(1)}%/yr`}
              onChange={v=>setCustomAppreciation(parseFloat(v.toFixed(1)))} min={0} max={25} step={0.5} color="#a78bfa"/>
            <div style={{ padding:"12px 14px", background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.04)", borderRadius:"10px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontSize:"10px", color:"#94a3b8", letterSpacing:"0.08em", textTransform:"uppercase", fontFamily:"'DM Mono',monospace" }}>Dividend Yield</div>
                  <div style={{ fontSize:"9px", color:"#6b7280", marginTop:"2px" }}>live rate from {stock.ticker}</div>
                </div>
                <div style={{ fontSize:"18px", fontWeight:"700", color:sc, fontFamily:"'DM Mono',monospace" }}>{stock.yield.toFixed(2)}%</div>
              </div>
            </div>
            {customAppreciation!==null && (
              <button onClick={()=>setCustomAppreciation(null)}
                style={{ marginTop:"12px", background:"none", border:"1px solid #1a1a30", borderRadius:"7px", padding:"6px 12px", fontSize:"9px", color:"#94a3b8", cursor:"pointer", fontFamily:"'DM Mono',monospace", letterSpacing:"0.1em", width:"100%" }}>
                ↺ RESET TO {stock.ticker} DEFAULT ({baseStock.appreciation}%)
              </button>
            )}
          </div>
        </div>

        {/* MILESTONE BADGES */}
        {milestoneDots.length>0 && (
          <div style={{ display:"flex", gap:"6px", flexWrap:"wrap" }}>
            {milestoneDots.map(({val,yr})=>(
              <span key={val} className="pill" style={{ background:`${sc}08`, border:`1px solid ${sc}18`, color:sc, fontSize:"10px", padding:"5px 12px" }}>
                {fmt(val)} → yr {yr}
              </span>
            ))}
          </div>
        )}

        {/* ── SHARE ROW ── */}
        <div className="card" style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:"10px", flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:"160px" }}>
            <div style={{ fontSize:"12px", fontWeight:"700", marginBottom:"2px" }}>Share your simulation</div>
            <div style={{ fontSize:"10px", color:"#94a3b8" }}>Post to Reddit r/dividends · r/Fire · Twitter/X</div>
          </div>
          <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
            <button className="sharebtn" onClick={previewCard}
              style={{ background:`${sc}18`, color:sc, border:`1px solid ${sc}33` }}>
              📸 Generate Card
            </button>
            <button className="sharebtn" onClick={copyURL}
              style={{ background:"rgba(255,255,255,0.05)", color:"#ccc", border:"1px solid rgba(255,255,255,0.1)" }}>
              {shareMsg==="copied" ? "✓ Link Copied!" : "🔗 Copy Link"}
            </button>
          </div>
        </div>

        {/* ── CTA / AFFILIATE ── */}
        <div style={{ background:"linear-gradient(135deg,#0a1f0f,#0c0c18 55%,#130820)", border:"1px solid rgba(125,249,166,0.08)", borderRadius:"18px", padding:"30px 22px", textAlign:"center" }}>
          <div style={{ fontSize:"9px", letterSpacing:"0.22em", color:sc, textTransform:"uppercase", marginBottom:"10px", fontFamily:"'DM Mono',monospace" }}>Ready to start?</div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"clamp(17px,3.5vw,26px)", fontWeight:"700", marginBottom:"7px", lineHeight:1.2 }}>
            Your {fmt(final.drip)} future<br/>starts with one account.
          </div>
          <p style={{ color:"#94a3b8", fontSize:"12px", marginBottom:"8px", lineHeight:1.7, fontStyle:"italic" }}>
            Both brokerages offer free DRIP — dividends reinvest automatically, no action needed.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px", maxWidth:"480px", margin:"0 auto 16px" }}>
            <a href={AFFILIATE.m1} target="_blank" rel="noopener noreferrer"
              style={{ background:sc, color:"#060612", border:"none", borderRadius:"10px", padding:"13px 18px", fontSize:"12px", fontWeight:"700", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", textDecoration:"none", display:"block", transition:"opacity .14s" }}
              onMouseEnter={e=>e.currentTarget.style.opacity=".85"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
              <div style={{ fontSize:"14px", marginBottom:"2px" }}>M1 Finance →</div>
              <div style={{ fontSize:"10px", opacity:.7, fontWeight:"500" }}>Auto DRIP · No fees · Free</div>
            </a>
            <a href={AFFILIATE.webull} target="_blank" rel="noopener noreferrer"
              style={{ background:"rgba(255,255,255,0.05)", color:"#fff", border:`1px solid ${sc}28`, borderRadius:"10px", padding:"13px 18px", fontSize:"12px", fontWeight:"700", cursor:"pointer", fontFamily:"'DM Sans',sans-serif", textDecoration:"none", display:"block", transition:"opacity .14s" }}
              onMouseEnter={e=>e.currentTarget.style.opacity=".75"} onMouseLeave={e=>e.currentTarget.style.opacity="1"}>
              <div style={{ fontSize:"14px", marginBottom:"2px" }}>Webull →</div>
              <div style={{ fontSize:"10px", opacity:.5, fontWeight:"500" }}>Free trades · DRIP enabled</div>
            </a>
          </div>
          <div style={{ fontSize:"8px", color:"#6b7280", letterSpacing:"0.06em" }}>AFFILIATE LINKS · NOT FINANCIAL ADVICE · SIMULATED RETURNS</div>
        </div>

      </div>
    </div>
  );
}
