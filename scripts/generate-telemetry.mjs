#!/usr/bin/env node
/**
 * Generates assets/telemetry.svg from live GitHub GraphQL data.
 * Usage:
 *   GITHUB_TOKEN=... node scripts/generate-telemetry.mjs
 *   node scripts/generate-telemetry.mjs --from-json /path/to/stats.json
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, "..", "assets", "telemetry.svg");

const USERNAME = process.env.GH_USERNAME || "sakshamjaiswal1";

function buildQuery(currentYear) {
  const yearFragments = [];
  for (let y = 2020; y <= currentYear; y++) {
    yearFragments.push(
      `y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") { contributionCalendar { totalContributions } }`
    );
  }
  const root = process.env.GH_USE_USER_QUERY === "1" ? `user(login: "${USERNAME}")` : "viewer";
  return `{
    account: ${root} {
      login
      createdAt
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: {field: UPDATED_AT, direction: DESC}) {
        totalCount
        nodes {
          isPrivate
          stargazerCount
          languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
            edges {
              size
              node { name color }
            }
          }
        }
      }
      pullRequests { totalCount }
      issues { totalCount }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount }
          }
        }
      }
      ${yearFragments.join("\n      ")}
    }
  }`;
}

async function fetchLiveData() {
  const token = process.env.GH_STATS_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("Set GITHUB_TOKEN or GH_STATS_TOKEN, or pass --from-json <path>.");
  }
  const year = new Date().getUTCFullYear();
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "sakshamjaiswal1-telemetry-generator",
    },
    body: JSON.stringify({ query: buildQuery(year) }),
  });
  if (!res.ok) {
    throw new Error(`GitHub GraphQL error ${res.status}: ${await res.text()}`);
  }
  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
  return json.data.account;
}

function fmtNum(n) {
  return Number(n).toLocaleString("en-US");
}

function fmtCompact(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

function fmtBytes(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(1)} MB`;
  return `${Math.round(bytes / 1000)} KB`;
}

function monthLabel(ym) {
  const [y, m] = ym.split("-");
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${names[Number(m) - 1]} '${y.slice(2)}`;
}

function shortMonthLabel(ym) {
  const [y, m] = ym.split("-");
  const letters = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${letters[Number(m) - 1]}`;
}

function computeStats(account) {
  const cal = account.contributionsCollection.contributionCalendar;
  const days = cal.weeks.flatMap((w) => w.contributionDays);

  // Monthly aggregation across the calendar window
  const monthlyMap = new Map();
  for (const d of days) {
    const ym = d.date.slice(0, 7);
    monthlyMap.set(ym, (monthlyMap.get(ym) || 0) + d.contributionCount);
  }
  const monthly = [...monthlyMap.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12);

  // Active days & streaks
  let activeDays = 0;
  let longestStreak = 0;
  let cur = 0;
  for (const d of days) {
    if (d.contributionCount > 0) {
      activeDays++;
      cur++;
      if (cur > longestStreak) longestStreak = cur;
    } else {
      cur = 0;
    }
  }
  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].contributionCount > 0) currentStreak++;
    else if (i === days.length - 1) continue;
    else break;
  }

  // Yearly totals
  const yearly = [];
  for (const [k, v] of Object.entries(account)) {
    if (/^y\d{4}$/.test(k) && v?.contributionCalendar) {
      yearly.push({ year: Number(k.slice(1)), total: v.contributionCalendar.totalContributions });
    }
  }
  yearly.sort((a, b) => a.year - b.year);
  const allTimeContribs = yearly.length
    ? yearly.reduce((sum, y) => sum + y.total, 0)
    : cal.totalContributions;

  // Repos & Languages by bytes
  let publicRepos = 0;
  let privateRepos = 0;
  let totalStars = 0;
  const rawLangs = new Map();
  for (const r of account.repositories.nodes) {
    if (r.isPrivate) privateRepos++;
    else publicRepos++;
    totalStars += r.stargazerCount || 0;
    for (const edge of r.languages?.edges || []) {
      let name = edge.node.name;
      if (name === "CSS" || name === "SCSS") name = "CSS / SCSS";
      if (name === "PLpgSQL" || name === "TSQL") name = "SQL / PLpgSQL";
      rawLangs.set(name, (rawLangs.get(name) || 0) + edge.size);
    }
  }

  const palette = {
    TypeScript: "#38bdf8",
    Rust: "#f97316",
    JavaScript: "#facc15",
    "SQL / PLpgSQL": "#34d399",
    HTML: "#fb7185",
    "CSS / SCSS": "#a78bfa",
    Python: "#60a5fa",
    Solidity: "#c084fc",
  };

  const sortedLangs = [...rawLangs.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const totalBytes = [...rawLangs.values()].reduce((a, b) => a + b, 0) || 1;
  const topSum = sortedLangs.reduce((a, [, sz]) => a + sz, 0) || 1;
  const languages = sortedLangs.map(([name, bytes]) => ({
    name,
    bytes,
    pct: (bytes / topSum) * 100,
    color: palette[name] || "#94a3b8",
  }));

  const joinedYear = new Date(account.createdAt).getUTCFullYear();
  const nowYear = new Date().getUTCFullYear();
  const yearsOnGh = Math.max(1, nowYear - joinedYear);
  const latestDate = days[days.length - 1]?.date || new Date().toISOString().slice(0, 10);

  return {
    login: account.login || USERNAME,
    yearsOnGh,
    latestDate,
    allTimeContribs,
    lastYearContribs: cal.totalContributions,
    totalPRs: account.pullRequests?.totalCount || 0,
    totalIssues: account.issues?.totalCount || 0,
    totalRepos: account.repositories.totalCount || publicRepos + privateRepos,
    publicRepos,
    privateRepos,
    totalStars,
    activeDays,
    currentStreak,
    longestStreak,
    monthly,
    yearly: yearly.filter((y) => y.total > 5),
    languages,
    totalBytes,
  };
}

function buildSmoothPath(points) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const tension = 0.22;
    const cp1x = p1.x + (p2.x - p0.x) * tension;
    const cp1y = p1.y + (p2.y - p0.y) * tension;
    const cp2x = p2.x - (p3.x - p1.x) * tension;
    const cp2y = p2.y - (p3.y - p1.y) * tension;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

function renderSvg(s) {
  // Chart geometry inside Left Card (x: 36..734, y: 184..446)
  const chartX = 82;
  const chartY = 248;
  const chartW = 626;
  const chartH = 148;
  const maxVal = Math.max(...s.monthly.map(([, v]) => v), 50);
  const yCeiling = Math.ceil(maxVal / 50) * 50;

  const points = s.monthly.map(([ym, val], idx) => {
    const x = chartX + (idx / Math.max(1, s.monthly.length - 1)) * chartW;
    const y = chartY + chartH - (val / yCeiling) * chartH;
    return { ym, val, x, y };
  });

  const peakPoint = points.reduce((best, p) => (p.val >= best.val ? p : best), points[0]);
  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(chartY + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(chartY + chartH).toFixed(1)} Z`;

  // Horizontal grid lines (4 ticks)
  const gridTicks = [0, 1 / 3, 2 / 3, 1].map((f) => {
    const val = Math.round(yCeiling * f);
    const y = chartY + chartH - f * chartH;
    return { val, y };
  });

  // Segmented language capsule geometry inside Right Card (x: 750..1164)
  const segX = 774;
  const segY = 242;
  const segW = 366;
  const segH = 12;
  const segGap = 3;
  const usableW = segW - segGap * Math.max(0, s.languages.length - 1);
  let cursorX = segX;
  const segRects = s.languages.map((lang) => {
    const w = Math.max(8, (lang.pct / 100) * usableW);
    const rect = `<rect x="${cursorX.toFixed(1)}" y="${segY}" width="${w.toFixed(1)}" height="${segH}" rx="4" fill="${lang.color}"/>`;
    cursorX += w + segGap;
    return rect;
  });

  // Language legend rows
  const langRows = s.languages
    .map((lang, idx) => {
      const y = 278 + idx * 26;
      const barX = 916;
      const barW = 104;
      const fillW = Math.max(8, (lang.pct / 100) * barW);
      return `
      <circle cx="780" cy="${y - 4}" r="4.2" fill="${lang.color}"/>
      <text x="794" y="${y}" fill="#e2e8f0" font-size="12.5" font-weight="600">${lang.name}</text>
      <rect x="${barX}" y="${y - 8}" width="${barW}" height="6" rx="3" fill="#131e36"/>
      <rect x="${barX}" y="${y - 8}" width="${fillW.toFixed(1)}" height="6" rx="3" fill="${lang.color}"/>
      <text x="1078" y="${y}" text-anchor="end" fill="#f8fafc" font-size="12" font-weight="700">${lang.pct.toFixed(1)}%</text>
      <text x="1142" y="${y}" text-anchor="end" fill="#64748b" font-size="11">${fmtBytes(lang.bytes)}</text>`;
    })
    .join("");

  // Yearly compact strip text
  const yearlySummary = s.yearly
    .slice(-5)
    .map((y) => `${y.year}: ${fmtCompact(y.total)}`)
    .join("  ·  ");

  // Peak callout box position (clean breathing room above-left of peak dot)
  const calloutW = 78;
  const calloutX = Math.min(chartX + chartW - calloutW - 14, Math.max(chartX, peakPoint.x - calloutW / 2));
  const calloutY = Math.max(chartY - 14, peakPoint.y - 36);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 472" width="1200" height="472" role="img" aria-label="GitHub Engineering Telemetry Dashboard for ${s.login}">
  <defs>
    <linearGradient id="tbg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070b14"/>
      <stop offset="52%" stop-color="#0d1426"/>
      <stop offset="100%" stop-color="#090d1a"/>
    </linearGradient>

    <linearGradient id="tbar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>

    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="55%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#f97316"/>
    </linearGradient>

    <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/>
      <stop offset="65%" stop-color="#6366f1" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#070b14" stop-opacity="0"/>
    </linearGradient>

    <radialGradient id="tglowL" cx="12%" cy="18%" r="42%">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#f97316" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="tglowR" cx="88%" cy="22%" r="44%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>

    <pattern id="tgrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#94a3b8" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>

    <clipPath id="tclip">
      <rect x="0" y="0" width="1200" height="472" rx="18"/>
    </clipPath>
  </defs>

  <g clip-path="url(#tclip)">
    <!-- Canvas -->
    <rect width="1200" height="472" fill="url(#tbg)"/>
    <rect width="1200" height="472" fill="url(#tgrid)"/>
    <rect width="1200" height="472" fill="url(#tglowL)"/>
    <rect width="1200" height="472" fill="url(#tglowR)"/>
    <rect x="0" y="0" width="1200" height="3" fill="url(#tbar)"/>

    <!-- Top Telemetry Bar -->
    <circle cx="48" cy="42" r="4.5" fill="#10b981"/>
    <circle cx="48" cy="42" r="4.5" fill="none" stroke="#10b981" stroke-width="1.5" opacity="0.7">
      <animate attributeName="r" values="4.5;9.5;4.5" dur="2.4s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.7;0;0.7" dur="2.4s" repeatCount="indefinite"/>
    </circle>
    <text x="64" y="46.5" fill="#f1f5f9" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="13" font-weight="700" letter-spacing="0.8">
      LIVE GITHUB TELEMETRY  ·  @${s.login}
    </text>
    <rect x="866" y="27" width="298" height="28" rx="14" fill="#0f172a" fill-opacity="0.9" stroke="#1e293b" stroke-width="1"/>
    <text x="1015" y="45" text-anchor="middle" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="11">
      ${s.yearsOnGh} YRS ACTIVE  ·  SYNCED ${s.latestDate}
    </text>

    <!-- ROW 1: 4 Bento KPI Cards -->
    <g font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif">
      <!-- KPI 1: All-Time Contributions -->
      <rect x="36" y="72" width="270" height="94" rx="12" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
      <rect x="48" y="72" width="246" height="2.5" rx="1.25" fill="#38bdf8"/>
      <text x="54" y="96" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8">ALL-TIME CONTRIBUTIONS</text>
      <text x="54" y="132" fill="#f8fafc" font-size="30" font-weight="800">${fmtNum(s.allTimeContribs)}</text>
      <text x="54" y="152" fill="#38bdf8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">${fmtNum(s.lastYearContribs)} in last 12 months</text>

      <!-- KPI 2: Pull Requests Shipped -->
      <rect x="322" y="72" width="270" height="94" rx="12" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
      <rect x="334" y="72" width="246" height="2.5" rx="1.25" fill="#f97316"/>
      <text x="340" y="96" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8">PULL REQUESTS SHIPPED</text>
      <text x="340" y="132" fill="#f8fafc" font-size="30" font-weight="800">${fmtNum(s.totalPRs)}</text>
      <text x="340" y="152" fill="#fb923c" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">${fmtNum(s.totalIssues)} issues · enterprise &amp; OSS</text>

      <!-- KPI 3: Repositories Owned -->
      <rect x="608" y="72" width="270" height="94" rx="12" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
      <rect x="620" y="72" width="246" height="2.5" rx="1.25" fill="#818cf8"/>
      <text x="626" y="96" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8">REPOSITORIES BUILT</text>
      <text x="626" y="132" fill="#f8fafc" font-size="30" font-weight="800">${fmtNum(s.totalRepos)}</text>
      <text x="626" y="152" fill="#a5b4fc" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">${s.publicRepos} public · ${s.privateRepos} private · ${s.totalStars} ★</text>

      <!-- KPI 4: Active Ship Days & Streak -->
      <rect x="894" y="72" width="270" height="94" rx="12" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
      <rect x="906" y="72" width="246" height="2.5" rx="1.25" fill="#34d399"/>
      <text x="912" y="96" fill="#94a3b8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="600" letter-spacing="0.8">ACTIVE SHIP DAYS (12M)</text>
      <text x="912" y="132" fill="#f8fafc" font-size="30" font-weight="800">${fmtNum(s.activeDays)}</text>
      <text x="912" y="152" fill="#34d399" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11">${s.currentStreak}d active streak · ${peakPoint.val} peak/mo</text>
    </g>

    <!-- ROW 2 LEFT: Contribution Velocity Spline Card -->
    <rect x="36" y="182" width="698" height="260" rx="14" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
    <text x="58" y="210" fill="#f8fafc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">
      Contribution Velocity · 12M
    </text>
    <text x="712" y="210" text-anchor="end" fill="#64748b" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5">
      ${yearlySummary}
    </text>

    <!-- Gridlines & Y-Axis -->
    ${gridTicks
      .map(
        (t) => `
    <line x1="${chartX}" y1="${t.y.toFixed(1)}" x2="${chartX + chartW}" y2="${t.y.toFixed(1)}" stroke="#1e293b" stroke-width="1" stroke-dasharray="3 4"/>
    <text x="${chartX - 10}" y="${(t.y + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5">${t.val}</text>`
      )
      .join("")}

    <!-- Area & Glowing Line -->
    <path d="${areaPath}" fill="url(#areaGrad)"/>
    <path d="${linePath}" fill="none" stroke="url(#lineGrad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Data Nodes & X-Axis Labels -->
    ${points
      .map((p) => {
        const isPeak = p.ym === peakPoint.ym;
        return `
    ${
      isPeak
        ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8" fill="#f97316" fill-opacity="0.28">
      <animate attributeName="r" values="6;11;6" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="fill-opacity" values="0.35;0.08;0.35" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="#f97316" stroke="#fff7ed" stroke-width="1.5"/>`
        : `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" fill="#0b1222" stroke="#38bdf8" stroke-width="1.8"/>`
    }
    <text x="${p.x.toFixed(1)}" y="${chartY + chartH + 20}" text-anchor="middle" fill="${isPeak ? "#fb923c" : "#64748b"}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="${isPeak ? "700" : "500"}">${shortMonthLabel(p.ym)}</text>`;
      })
      .join("")}

    <!-- Peak Callout Pill -->
    <rect x="${calloutX.toFixed(1)}" y="${calloutY.toFixed(1)}" width="${calloutW}" height="22" rx="6" fill="#172038" stroke="#f97316" stroke-width="1"/>
    <text x="${(calloutX + calloutW / 2).toFixed(1)}" y="${(calloutY + 14.5).toFixed(1)}" text-anchor="middle" fill="#fdba74" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700">
      ${peakPoint.val} · ${monthLabel(peakPoint.ym).split(" ")[0]}
    </text>

    <!-- ROW 2 RIGHT: Codebase Language Footprint Card -->
    <rect x="750" y="182" width="414" height="260" rx="14" fill="#0b1222" fill-opacity="0.92" stroke="#1e293b" stroke-width="1"/>
    <text x="774" y="210" fill="#f8fafc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif" font-size="14" font-weight="700">
      Codebase Footprint (By Bytes)
    </text>
    <text x="1140" y="210" text-anchor="end" fill="#38bdf8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="600">
      ${fmtBytes(s.totalBytes)} total
    </text>
    <text x="774" y="228" fill="#64748b" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5">
      ${s.privateRepos > 0 ? "Public + private repos" : "Public repositories"} · ${s.languages[0]?.name || "TS"} #1 · ${s.languages[1]?.name || "Rust"} #2
    </text>

    <!-- Segmented Capsule Bar -->
    <g>
      ${segRects.join("\n      ")}
    </g>

    <!-- Language Breakdown List -->
    <g font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace">
      ${langRows}
    </g>

    <!-- Outer Border -->
    <rect x="0.75" y="0.75" width="1198.5" height="470.5" rx="17.5" fill="none" stroke="#1e293b" stroke-width="1.5"/>
  </g>
</svg>
`;
}

async function main() {
  const fromJsonIdx = process.argv.indexOf("--from-json");
  let account;
  if (fromJsonIdx !== -1 && process.argv[fromJsonIdx + 1]) {
    const raw = JSON.parse(fs.readFileSync(process.argv[fromJsonIdx + 1], "utf8"));
    account = raw.data?.account || raw.data?.viewer || raw;
  } else {
    account = await fetchLiveData();
  }

  const stats = computeStats(account);
  const svg = renderSvg(stats);
  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, svg, "utf8");
  console.log(`Generated ${OUT_PATH} (${stats.allTimeContribs} all-time contribs, ${stats.totalPRs} PRs, ${stats.totalRepos} repos)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
