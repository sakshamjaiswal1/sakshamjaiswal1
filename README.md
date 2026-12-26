<div align="center">
  <img src="./assets/banner.svg" alt="Saksham Jaiswal — Senior Software Engineer, Rust Systems, Web3 & Full-Stack Architect" width="100%" />
</div>

<br/>

<div align="center">
  <a href="mailto:sjais973@gmail.com">
    <img src="https://img.shields.io/badge/Email-sjais973%40gmail.com-0f172a?style=for-the-badge&logo=gmail&logoColor=38bdf8" alt="Email Saksham Jaiswal" />
  </a>
  <a href="https://www.linkedin.com/in/sakshamjaiswal1/">
    <img src="https://img.shields.io/badge/LinkedIn-sakshamjaiswal1-0f172a?style=for-the-badge&logo=linkedin&logoColor=818cf8" alt="LinkedIn" />
  </a>
  <a href="https://services.shiftold.in/">
    <img src="https://img.shields.io/badge/Portfolio-services.shiftold.in-0f172a?style=for-the-badge&logo=vercel&logoColor=f97316" alt="Portfolio" />
  </a>
  <a href="https://wa.me/917409571001">
    <img src="https://img.shields.io/badge/WhatsApp-Connect-0f172a?style=for-the-badge&logo=whatsapp&logoColor=34d399" alt="WhatsApp" />
  </a>
</div>

<p align="center">
  <a href="#flagship-rust-trading"><b>🦀 Flagship: Rust Trading Engine</b></a> &nbsp;·&nbsp;
  <a href="#enterprise-experience"><b>🏢 Enterprise &amp; Web3</b></a> &nbsp;·&nbsp;
  <a href="#side-projects-lab"><b>🧪 Personal Side Projects</b></a> &nbsp;·&nbsp;
  <a href="#complete-skills"><b>🛠️ All Skills</b></a> &nbsp;·&nbsp;
  <a href="#github-telemetry"><b>📊 Telemetry</b></a>
</p>

---

### ⚡ About Me

I'm a **Senior Software Engineer** (**5+ years of experience**, B.Tech from **NIT Uttarakhand**) currently building flagship travel commerce & AI booking products at **Unravel** ([Unravel Book](https://book.unravelapp.com/) & [Tawuniya × Unravel](https://tawuniya.unravelapp.com/)), and previously engineering DeFi protocols at **Sperax DAO** and high-traffic Web3 trading apps (**BullX**, **Mintify**, **Chaquen**, **Magically**).

- 🦀 **Flagship Focus — Rust Systems, Quant Trading & MCP:** Built a full-stack **Rust (Edition 2024) + React 19** multi-exchange quantitative trading engine, backtesting lab, and **15-tool Model Context Protocol (MCP)** server with native compiled binaries and real-time SSE streaming.
- 🏢 **Enterprise, Travel Commerce & Web3:** Shipped enterprise white-label travel platforms (**Unravel Book**, **Tawuniya**), production DeFi stablecoins (**Sperax USDs**), WebSocket trading dashboards (**BullX**), NFT marketplaces (**Mintify**), a **10K+ DAU** NFT Chrome Extension (**Magically**), and cross-platform **React Native** apps.
- 🧪 **Relentless Weekend Builder:** On the side, I build and deploy full multi-tenant SaaS systems (Nx monorepos, Postgres 17 RLS, Three.js 3D WebGL, on-device Whisper ONNX WASM AI, Rust local-first tooling) running across **9 live production domains**.
- 🌍 **Open Globally** to high-leverage remote Staff/Senior engineering roles, Rust/AI systems teams, and ambitious technical collaborations.

---

<a id="flagship-rust-trading"></a>
### 🦀 Flagship Project — `trading-algorithms-rust`

> **Quantitative Trading Engine, 15-Tool MCP Server & Real-Time Research Desk**  
> ![Rust Edition 2024](https://img.shields.io/badge/Rust-Edition_2024-ea580c?style=flat-square&logo=rust&logoColor=white) ![Architecture](https://img.shields.io/badge/Architecture-Shared_Core_%2B_3_Native_Binaries-0f172a?style=flat-square&logo=rust&logoColor=fb923c) ![Deployment](https://img.shields.io/badge/Runtime-Local--First_·_Unhosted_by_Design-10b981?style=flat-square) ![Tests](https://img.shields.io/badge/Verified-104_Unit_%26_Stdio_E2E_Tests-38bdf8?style=flat-square)

A full-stack **Rust + React 19** quantitative research, multi-exchange algorithmic scanning, backtesting, and AI agent execution platform — migrated end-to-end from TypeScript into native LLVM-compiled Rust binaries (`lto = "thin"`). **Intentionally runs locally (unhosted)** so exchange API keys, execution guards, and strategy state never leave the local Rust process — the browser UI receives only boolean readiness flags.

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>⚙️ Shared Rust Core + 3 Native Binaries (<code>server/</code>)</h4>
      <ul>
        <li><b><code>trading-mcp</code> (AI Agent MCP Server):</b> Built on the official <b><code>rmcp</code> v3</b> stdio transport exposing <b>15 structured trading &amp; research tools</b> to Claude / Cursor with strict stderr IST JSON logging and black-box JSON-RPC stdio E2E tests.</li>
        <li><b><code>trading-cli</code> (17-Command <code>clap</code> CLI):</b> Single typed binary covering live scanners, single-symbol / basket / Top-40 backtests, bracket orders, options bias analysis, and NSE cash equities scans.</li>
        <li><b><code>trading-api</code> (Axum 0.8 + Tokio HTTP/SSE Bridge):</b> Real-time REST &amp; <b>Server-Sent Events (SSE)</b> server streaming live alerts, P&amp;L, and background scanner loops to the React desk — with Bearer auth, <code>API_READ_ONLY</code> kill switch, and shared <b>SQLite WAL</b> (<code>sqlx 0.8</code>).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h4>📈 Multi-Exchange Strategies, Backtest Lab &amp; Desk UI (<code>client/</code>)</h4>
      <ul>
        <li><b>Binance USDT-M Futures:</b> HMAC-SHA256 signed REST client, Open Interest (OI) cache, bracket long/short execution, <b>MA + VWAP + Wilder RSI</b> scanner, and isolated <b>Morning 5:30 PM IST</b> strategy + scheduler.</li>
        <li><b>Delta Exchange India &amp; Upstox V3 (NSE):</b> Options chain &amp; OI wall directional bias analyzer plus isolated NSE 5m cash equities module with <b>1,320 NIFTY-500 aliases embedded via <code>include_str!</code></b> &amp; Bhavcopy backtesting.</li>
        <li><b>Zero-Copy Backtesting, Risk Guard &amp; React Desk:</b> Borrowed-slice (<code>&amp;[Candle]</code>, <code>Cow&lt;[T]&gt;</code>) backtest engines with CSV exports, daily stop-loss UTC midnight reset, Slack alerts, dark-mode <b>React 19 + Recharts</b> desk (6 modules), plus CI with <code>clippy -D warnings</code>, <code>cargo audit</code>, <code>cargo deny</code>, Gitleaks &amp; <code>release-please</code>.</li>
      </ul>
    </td>
  </tr>
</table>

<p><code>Rust 2024</code> <code>Tokio</code> <code>Axum 0.8</code> <code>rmcp v3 (MCP)</code> <code>Clap</code> <code>SQLx SQLite WAL</code> <code>SSE Streaming</code> <code>HMAC-SHA256</code> <code>React 19</code> <code>TanStack Query</code> <code>Recharts</code> <code>Tailwind v4</code> <code>Gitleaks</code></p>

---

<a id="enterprise-experience"></a>
### 🏢 Enterprise Career & Major Production Systems

#### Professional Track Record

| Company & Role | Period | High-Impact Production Work |
| :--- | :--- | :--- |
| **Unravel** · *Senior Software Engineer* | `Jul 2025 – Present` | Engineering flagship full-stack web interfaces and backend services for Unravel's **Travel Commerce OS** — powering **[Unravel Book](https://book.unravelapp.com/)**, enterprise white-label **[Tawuniya × Unravel](https://tawuniya.unravelapp.com/)**, video-first discovery, booking engines, and **Aide** (AI travel companion). |
| **[Sperax DAO](https://app.sperax.io/)** · *Frontend Developer* | `Sep 2023 – Jul 2025` | Built & maintained the **Sperax USD (USDs)** automated yield-bearing DeFi stablecoin platform (React, Next.js, TypeScript, Wagmi, Viem, Ethers.js, Redux), streamlined multi-wallet DeFi transactions, optimized frontend performance, and contributed to **React Native** iOS/Android apps. |
| **Ritewind Studios** · *Frontend Web Developer* | `Jul 2022 – Dec 2023` | Contributed to **Magically (formerly AlphaSharks)**, a Web3 NFT trading platform with **10,000+ daily users**; built & deployed its **Chrome Extension** for real-time NFT analytics & wallet tracking; led frontend engineering of the **Cruffin Hybrid App** (React Native + WebView). |
| **Six30Labs** · *Software Development Engineer I* | `Jun 2021 – Jul 2022` | Built the **Diana Art Gallery** Next.js digital-art e-commerce storefront and an interactive **Real Estate Digital Transformation Dashboard** for enterprise client reporting. |

#### Major Enterprise, Travel Commerce & Web3 Products Shipped

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>✈️ <a href="https://book.unravelapp.com/">Unravel Book</a> — Flagship Travel Commerce &amp; AI Booking</h4>
      <p>
        <a href="https://book.unravelapp.com/"><img src="https://img.shields.io/badge/LIVE-book.unravelapp.com-0ea5e9?style=flat-square&logo=googlechrome&logoColor=white" alt="Unravel Book Live" /></a>
      </p>
      <p>Flagship consumer &amp; B2B travel booking platform at <b>Unravel</b> combining swipeable short-form video discovery, global hotel &amp; trip booking flows, and <b>Aide</b> — an integrated AI travel planning assistant.</p>
    </td>
    <td width="50%" valign="top">
      <h4>🏛️ <a href="https://tawuniya.unravelapp.com/">Tawuniya × Unravel</a> — Enterprise White-Label Travel Ecosystem</h4>
      <p>
        <a href="https://tawuniya.unravelapp.com/"><img src="https://img.shields.io/badge/LIVE-tawuniya.unravelapp.com-10b981?style=flat-square&logo=googlechrome&logoColor=white" alt="Tawuniya Unravel Live" /></a>
      </p>
      <p>Enterprise white-label deployment of Unravel's Travel Commerce OS for <b>Tawuniya</b> (Saudi Arabia's leading insurance ecosystem), embedding video-first discovery, AI-guided planning, and end-to-end travel booking natively.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🔹 <a href="https://app.sperax.io/">Sperax DAO (USDs)</a> · Defimine · CoinForge</h4>
      <p>
        <a href="https://app.sperax.io/"><img src="https://img.shields.io/badge/LIVE-app.sperax.io-31c48d?style=flat-square&logo=ethereum&logoColor=white" alt="Sperax DAO Live" /></a>
      </p>
      <p>Core DeFi protocol engineering across the <b>Sperax USD</b> yield-bearing stablecoin app, <b>Defimine</b> (AI-driven DeFi yield generation), and <b>CoinForge</b> (on-chain referral &amp; token launchpad) — built with React, Next.js, TypeScript, Wagmi, Viem, Ethers.js &amp; Redux.</p>
    </td>
    <td width="50%" valign="top">
      <h4>⚡ <a href="https://bullx.io/">BullX</a> — Real-Time Crypto Trading Platform</h4>
      <p>
        <a href="https://bullx.io/"><img src="https://img.shields.io/badge/LIVE-bullx.io-f59e0b?style=flat-square&logo=tradingview&logoColor=white" alt="BullX Live" /></a>
      </p>
      <p>Engineered high-velocity trading dashboards &amp; cross-chain Webapp/PWA experiences powered by <b>TradingView</b>, <b>Firebase</b>, multi-wallet integrations, and low-latency <b>WebSocket</b> market data streams.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>💎 <a href="https://app.mintify.com/">Mintify</a> &amp; Magically — Pro NFT Trading</h4>
      <p>
        <a href="https://app.mintify.com/"><img src="https://img.shields.io/badge/LIVE-app.mintify.com-818cf8?style=flat-square&logo=opensea&logoColor=white" alt="Mintify Live" /></a>
      </p>
      <p>Developed high-throughput NFT marketplace orderbook &amp; trading UIs at <b>Mintify</b> alongside <b>Magically's</b> 10K+ DAU trading suite and real-time analytics <b>Chrome Extension</b>.</p>
    </td>
    <td width="50%" valign="top">
      <h4>🎮 <a href="https://app.chaquen.io/">Chaquen</a> — Polygon Web3 Fantasy Sports</h4>
      <p>
        <a href="https://app.chaquen.io/"><img src="https://img.shields.io/badge/LIVE-app.chaquen.io-a855f7?style=flat-square&logo=polygon&logoColor=white" alt="Chaquen Live" /></a>
      </p>
      <p>Built &amp; scaled a Polygon-based blockchain fantasy sports platform with live match telemetry, seamless wallet onboarding, Firebase real-time sync, and Redux state architecture.</p>
    </td>
  </tr>
</table>

---

<a id="side-projects-lab"></a>
### 🧪 Personal Side Projects & Weekend Engineering Lab

> Independent after-hours & hobby builds where I experiment with multi-tenant Postgres RLS, spatial 3D WebGL, on-device WASM AI, and local-first Rust tooling — **9 domains live in production** ([full showcase at services.shiftold.in ↗](https://services.shiftold.in/)).

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>🚚 Dispatch OS — Multi-Tenant Fleet &amp; OTP Delivery PWA</h4>
      <p>
        <a href="https://haulmitra.shiftold.in"><img src="https://img.shields.io/badge/LIVE-HaulMitra-0ea5e9?style=flat-square&logo=vercel&logoColor=white" alt="HaulMitra" /></a>
        <a href="https://rajconstruction.shiftold.in"><img src="https://img.shields.io/badge/LIVE-Aarohi%20Concrete-f59e0b?style=flat-square&logo=vercel&logoColor=white" alt="Aarohi Concrete" /></a>
      </p>
      <p>White-label Nx + React 19 PWA sharing one Supabase backend (<b>39 SQL migrations</b>, <b>9 Edge Functions</b>, PGlite Postgres 17 RLS tests). Features an <b>on-device EN + Hindi/Hinglish Whisper ONNX WASM Voice Copilot</b> in Web Workers, Leaflet live GPS radar, zero-app customer/driver links, edge-verified 6-digit unloading OTPs, and UPI QR billing.</p>
    </td>
    <td width="50%" valign="top">
      <h4>🏋️ Fitness Clubs OS — Multi-Tenant Gym Platform &amp; 3D Labs</h4>
      <p>
        <a href="https://allfitness.shiftold.in"><img src="https://img.shields.io/badge/LIVE-All%20Fitness-f97316?style=flat-square&logo=vercel&logoColor=white" alt="All Fitness" /></a>
        <a href="https://tejaswinifitness.shiftold.in"><img src="https://img.shields.io/badge/LIVE-Tejaswini%20Fitness-6366f1?style=flat-square&logo=vercel&logoColor=white" alt="Tejaswini Fitness" /></a>
        <a href="https://github.com/sakshamjaiswal1/fitness-clubs"><img src="https://img.shields.io/badge/REPO-GitHub-1e293b?style=flat-square&logo=github&logoColor=white" alt="Fitness Clubs Repo" /></a>
      </p>
      <p>Single Nx + React 19 + Three.js codebase powering branded club storefronts &amp; branch-isolated admin ops (<b>15 SQL migrations</b>). Includes a <b>3D Barbell Lab</b>, Muscle Zone Explorer, 3D Diet Plate, live owner visual Website Editor, universal camera <code>jsQR</code> pass check-in, UPI PDF receipts, and bilingual diet/Reels hubs.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🏫 Digital Campus &amp; Multi-Tenant School ERP / CRM</h4>
      <p>
        <a href="https://glimsky.shiftold.in"><img src="https://img.shields.io/badge/LIVE-G--Sky%20CRM-4f46e5?style=flat-square&logo=vercel&logoColor=white" alt="G-Sky CRM" /></a>
        <a href="https://growing.shiftold.in"><img src="https://img.shields.io/badge/LIVE-Growing%20School-059669?style=flat-square&logo=vercel&logoColor=white" alt="Growing Public School" /></a>
        <a href="https://creative.shiftold.in"><img src="https://img.shields.io/badge/LIVE-Creative%20School-be123c?style=flat-square&logo=vercel&logoColor=white" alt="Creative Public School" /></a>
      </p>
      <p>White-label business &amp; K-12 education ERP backed by <b>62 SQL migrations</b> &amp; <b>25 Edge Functions</b>. Ships interactive <b>3D School Campus v2</b>, <b>40-seat 3D classroom attendance</b>, 3D flip Student ID cards, admissions pipelines, timetables, exams, Razorpay/UPI recurring fees, workflow builder &amp; Playwright E2E tests.</p>
    </td>
    <td width="50%" valign="top">
      <h4>🔍 Scout — Local-First Rust Job Desk</h4>
      <p>
        <a href="https://github.com/sakshamjaiswal1/automated-job-finder"><img src="https://img.shields.io/badge/REPO-automated--job--finder-ea580c?style=flat-square&logo=rust&logoColor=white" alt="Automated Job Finder Repo" /></a>
        <img src="https://img.shields.io/badge/MODE-100%25%20Local%20SQLite-10b981?style=flat-square" alt="Local SQLite" />
      </p>
      <p>Loopback <b>Rust (Axum 0.8 + Tokio + <code>rusqlite</code> + <code>lettre</code> TLS)</b> + React 19 job discovery workbench scanning Lever boards, Himalayas, YC India &amp; HN <i>Who's Hiring</i>. Ranks roles deterministically, renders job-tailored PDF resumes locally, and enforces explicit human review safeguards.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>🧩 GSKY Monorepo &amp; GenZ Uttarakhand</h4>
      <p>
        <a href="https://www.genzuttarakhand.in"><img src="https://img.shields.io/badge/LIVE-GenZ%20Uttarakhand-06b6d4?style=flat-square&logo=vercel&logoColor=white" alt="GenZ Uttarakhand" /></a>
      </p>
      <p>Layered <b>Nx 22 + pnpm</b> white-label React 19 platform with strict 4-layer module boundaries, Storybook component lab, and standalone embeddable <b>SDK widgets</b> powering educational cohorts at <code>genzuttarakhand.in</code>.</p>
    </td>
    <td width="50%" valign="top">
      <h4>🛍️ Tinley Retail &amp; Shiftold Studio</h4>
      <p>
        <a href="https://tinley-fe.vercel.app"><img src="https://img.shields.io/badge/LIVE-Tinley%20Commerce-10b981?style=flat-square&logo=vercel&logoColor=white" alt="Tinley Storefront" /></a>
        <a href="https://services.shiftold.in/"><img src="https://img.shields.io/badge/LIVE-Shiftold%203D%20Studio-818cf8?style=flat-square&logo=vercel&logoColor=white" alt="Shiftold Studio" /></a>
      </p>
      <p>Full-stack retail storefront (catalogs, wishlists, checkout, loyalty rewards &amp; store locator) + unified ops console, alongside an interactive <b>Three.js 3D WebGL</b> showcase with live service sandboxes &amp; scope builder.</p>
    </td>
  </tr>
</table>

<details>
<summary><b>📋 Quick Directory: All 9 Live Side-Project Deployments &amp; Multi-Tenant Architecture Rigor</b></summary>
<br/>

| Live App | Category | Core Engineering Rigor | URL |
| :--- | :--- | :--- | :--- |
| **HaulMitra** | Fleet &amp; OTP Dispatch OS | Local Whisper ONNX WASM Voice Copilot · Live GPS · 6-Digit Edge OTP | [haulmitra.shiftold.in ↗](https://haulmitra.shiftold.in) |
| **Aarohi Concrete** | Site Material Dispatch OS | Shared Dispatch OS white-label build · UPI QR Billing · PDF Challans | [rajconstruction.shiftold.in ↗](https://rajconstruction.shiftold.in) |
| **All Fitness** | Multi-Tenant Gym OS (Arena) | Three.js 3D Barbell Lab · QR Pass Check-In · Live Owner Visual Editor | [allfitness.shiftold.in ↗](https://allfitness.shiftold.in) |
| **Tejaswini Fitness** | Multi-Tenant Gym OS (Studio) | Isolated tenant build · Shared Supabase RLS · Bilingual Diet &amp; Reels | [tejaswinifitness.shiftold.in ↗](https://tejaswinifitness.shiftold.in) |
| **G-Sky (Glimsky)** | Unified CRM &amp; Ops Workspace | 62 SQL Migrations · 25 Edge Functions · Workflows &amp; Billing | [glimsky.shiftold.in ↗](https://glimsky.shiftold.in) |
| **Growing Public School** | CBSE K-12 Digital Campus | Interactive 3D Campus v2 · 40-Seat 3D Attendance · Razorpay &amp; UPI | [growing.shiftold.in ↗](https://growing.shiftold.in) |
| **Creative Public School** | STEAM Digital Campus ERP | White-label campus portal · 3D Flip ID Cards · Certificates &amp; Exams | [creative.shiftold.in ↗](https://creative.shiftold.in) |
| **GenZ Uttarakhand** | EdTech Cohorts Portal | Layered Nx + pnpm Monorepo · Build-Time Theming · SDK Widgets | [genzuttarakhand.in ↗](https://www.genzuttarakhand.in) |
| **Tinley** | Retail Storefront &amp; Admin | Mobile Checkout · Loyalty Rewards · Unified Inventory Ops Console | [tinley-fe.vercel.app ↗](https://tinley-fe.vercel.app) |

- **Zero-Leak Multi-Tenancy:** Build-time white-label brand compilation (`--mode=prod.<slug>`), automated cross-brand string/asset leak checks, strict 3-tier design-token audits, composite org+branch foreign keys, zero-grant secret tables, and **PGlite Postgres 17 RLS isolation suites** in CI.

</details>

---

<a id="complete-skills"></a>
### 🛠️ Complete Technical Skills & Arsenal

| Domain | Skills, Frameworks &amp; Technologies |
| :--- | :--- |
| **Languages** | ![Rust](https://img.shields.io/badge/Rust_2024-0f172a?style=flat-square&logo=rust&logoColor=f97316) ![TypeScript](https://img.shields.io/badge/TypeScript-0f172a?style=flat-square&logo=typescript&logoColor=3178C6) ![JavaScript](https://img.shields.io/badge/JavaScript_ES6%2B-0f172a?style=flat-square&logo=javascript&logoColor=F7DF1E) ![SQL](https://img.shields.io/badge/SQL-0f172a?style=flat-square&logo=postgresql&logoColor=60a5fa) ![Solidity](https://img.shields.io/badge/Solidity-0f172a?style=flat-square&logo=solidity&logoColor=cbd5e1) ![HTML5](https://img.shields.io/badge/HTML5-0f172a?style=flat-square&logo=html5&logoColor=E34F26) ![CSS3](https://img.shields.io/badge/CSS3-0f172a?style=flat-square&logo=css3&logoColor=38bdf8) ![Sass](https://img.shields.io/badge/Sass-0f172a?style=flat-square&logo=sass&logoColor=CC6699) |
| **Frontend, UI &amp; 3D WebGL** | ![React 19](https://img.shields.io/badge/React_19-0f172a?style=flat-square&logo=react&logoColor=61DAFB) ![Next.js](https://img.shields.io/badge/Next.js-0f172a?style=flat-square&logo=nextdotjs&logoColor=white) ![Three.js & WebGL](https://img.shields.io/badge/Three.js_%26_WebGL-0f172a?style=flat-square&logo=threedotjs&logoColor=white) ![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-0f172a?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0f172a?style=flat-square&logo=framer&logoColor=f472b6) ![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-0f172a?style=flat-square&logo=redux&logoColor=764ABC) ![Zustand](https://img.shields.io/badge/Zustand-0f172a?style=flat-square&logo=react&logoColor=f59e0b) ![TanStack Query](https://img.shields.io/badge/TanStack_Query-0f172a?style=flat-square&logo=reactquery&logoColor=FF4154) ![React Router 7](https://img.shields.io/badge/React_Router_7-0f172a?style=flat-square&logo=reactrouter&logoColor=CA4245) ![MUI](https://img.shields.io/badge/Material_UI-0f172a?style=flat-square&logo=mui&logoColor=007FFF) ![Ant Design](https://img.shields.io/badge/Ant_Design-0f172a?style=flat-square&logo=antdesign&logoColor=0170FE) ![Radix UI](https://img.shields.io/badge/Radix_%26_shadcn-0f172a?style=flat-square&logo=radixui&logoColor=white) ![Recharts](https://img.shields.io/badge/Recharts-0f172a?style=flat-square&logo=chartdotjs&logoColor=38bdf8) ![TradingView](https://img.shields.io/badge/TradingView-0f172a?style=flat-square&logo=tradingview&logoColor=38bdf8) ![Chrome Extensions](https://img.shields.io/badge/Chrome_Extensions-0f172a?style=flat-square&logo=googlechrome&logoColor=4285F4) ![Offline PWA](https://img.shields.io/badge/Offline_PWA-0f172a?style=flat-square&logo=pwa&logoColor=818cf8) ![Vite](https://img.shields.io/badge/Vite-0f172a?style=flat-square&logo=vite&logoColor=a855f7) ![Webpack](https://img.shields.io/badge/Webpack-0f172a?style=flat-square&logo=webpack&logoColor=8DD6F9) |
| **Mobile &amp; Geo** | ![React Native](https://img.shields.io/badge/React_Native_iOS_%26_Android-0f172a?style=flat-square&logo=react&logoColor=61DAFB) ![Hybrid WebView](https://img.shields.io/badge/Hybrid_WebView_Apps-0f172a?style=flat-square&logo=android&logoColor=3DDC84) ![Leaflet GPS](https://img.shields.io/badge/Leaflet_%26_Live_GPS-0f172a?style=flat-square&logo=leaflet&logoColor=4ade80) ![QR Scanning](https://img.shields.io/badge/Camera_QR_jsQR-0f172a?style=flat-square&logo=googlechrome&logoColor=e2e8f0) |
| **Backend, Systems &amp; Real-Time** | ![Axum](https://img.shields.io/badge/Axum-0f172a?style=flat-square&logo=rust&logoColor=fb923c) ![Tokio](https://img.shields.io/badge/Tokio_Async-0f172a?style=flat-square&logo=rust&logoColor=f97316) ![Clap CLI](https://img.shields.io/badge/Clap_CLI-0f172a?style=flat-square&logo=gnubash&logoColor=34d399) ![Node.js](https://img.shields.io/badge/Node.js-0f172a?style=flat-square&logo=nodedotjs&logoColor=339933) ![Express.js](https://img.shields.io/badge/Express.js-0f172a?style=flat-square&logo=express&logoColor=white) ![Deno Edge Functions](https://img.shields.io/badge/Edge_Functions_Deno-0f172a?style=flat-square&logo=deno&logoColor=38bdf8) ![REST APIs](https://img.shields.io/badge/REST_APIs-0f172a?style=flat-square&logo=fastapi&logoColor=009688) ![WebSockets](https://img.shields.io/badge/WebSockets-0f172a?style=flat-square&logo=socketdotio&logoColor=white) ![Server-Sent Events](https://img.shields.io/badge/Server--Sent_Events_SSE-0f172a?style=flat-square&logo=cloudflare&logoColor=f97316) ![HMAC-SHA256](https://img.shields.io/badge/HMAC--SHA256_%26_TLS_SMTP-0f172a?style=flat-square&logo=letsencrypt&logoColor=38bdf8) ![Razorpay & UPI](https://img.shields.io/badge/Razorpay_%26_UPI_QR-0f172a?style=flat-square&logo=razorpay&logoColor=60a5fa) |
| **AI, Agents &amp; Edge ML** | ![Model Context Protocol](https://img.shields.io/badge/Model_Context_Protocol_MCP-0f172a?style=flat-square&logo=anthropic&logoColor=fb923c) ![rmcp Stdio Servers](https://img.shields.io/badge/rmcp_Stdio_Servers-0f172a?style=flat-square&logo=rust&logoColor=f97316) ![AI Tool Integration](https://img.shields.io/badge/AI_Agent_Tooling-0f172a?style=flat-square&logo=openai&logoColor=34d399) ![Whisper ONNX WASM](https://img.shields.io/badge/Whisper_ONNX_WASM-0f172a?style=flat-square&logo=webassembly&logoColor=a78bfa) ![Transformers.js](https://img.shields.io/badge/Transformers.js-0f172a?style=flat-square&logo=huggingface&logoColor=fbbf24) ![Web Workers](https://img.shields.io/badge/Web_Workers-0f172a?style=flat-square&logo=javascript&logoColor=F7DF1E) |
| **Quant Trading &amp; Financial Systems** | ![Algorithmic Scanners](https://img.shields.io/badge/MA_%26_VWAP_%26_RSI_Scanners-0f172a?style=flat-square&logo=tradingview&logoColor=34d399) ![Backtesting Engines](https://img.shields.io/badge/Zero--Copy_Backtesting-0f172a?style=flat-square&logo=rust&logoColor=fb923c) ![Risk Controls](https://img.shields.io/badge/Risk_%26_Bracket_Orders-0f172a?style=flat-square&logo=rust&logoColor=fb7185) ![Binance Futures](https://img.shields.io/badge/Binance_USDT--M_Futures-0f172a?style=flat-square&logo=binance&logoColor=F0B90B) ![Delta Options](https://img.shields.io/badge/Delta_Options_%26_OI_Bias-0f172a?style=flat-square&logo=bitcoin&logoColor=f59e0b) ![Upstox NSE](https://img.shields.io/badge/Upstox_V3_NSE_Equities-0f172a?style=flat-square&logo=chartdotjs&logoColor=818cf8) ![Slack Alerts](https://img.shields.io/badge/Slack_Webhooks-0f172a?style=flat-square&logo=slack&logoColor=E01E5A) |
| **Web3, DeFi &amp; Blockchain** | ![Wagmi](https://img.shields.io/badge/Wagmi-0f172a?style=flat-square&logo=ethereum&logoColor=38bdf8) ![Viem](https://img.shields.io/badge/Viem-0f172a?style=flat-square&logo=ethereum&logoColor=818cf8) ![Ethers.js](https://img.shields.io/badge/Ethers.js-0f172a?style=flat-square&logo=ethereum&logoColor=60a5fa) ![Web3.js](https://img.shields.io/badge/Web3.js-0f172a?style=flat-square&logo=web3dotjs&logoColor=f59e0b) ![Polygon EVM](https://img.shields.io/badge/Polygon_%26_EVM-0f172a?style=flat-square&logo=polygon&logoColor=a855f7) ![DeFi Stablecoins](https://img.shields.io/badge/DeFi_Yield_%26_Wallets-0f172a?style=flat-square&logo=ethereum&logoColor=34d399) ![NFT Analytics](https://img.shields.io/badge/NFT_Analytics_%26_Trading-0f172a?style=flat-square&logo=opensea&logoColor=38bdf8) |
| **Databases &amp; Multi-Tenancy** | ![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL_17_RLS-0f172a?style=flat-square&logo=postgresql&logoColor=60a5fa) ![Supabase](https://img.shields.io/badge/Supabase-0f172a?style=flat-square&logo=supabase&logoColor=3ECF8E) ![SQLite](https://img.shields.io/badge/SQLite_SQLx_WAL-0f172a?style=flat-square&logo=sqlite&logoColor=38bdf8) ![MongoDB](https://img.shields.io/badge/MongoDB-0f172a?style=flat-square&logo=mongodb&logoColor=47A248) ![Firebase](https://img.shields.io/badge/Firebase-0f172a?style=flat-square&logo=firebase&logoColor=FFCA28) ![PGlite](https://img.shields.io/badge/PGlite_Isolation_Tests-0f172a?style=flat-square&logo=postgresql&logoColor=34d399) ![Multi-Tenant SaaS](https://img.shields.io/badge/White--Label_Multi--Tenancy-0f172a?style=flat-square&logo=databricks&logoColor=f97316) |
| **Monorepos, QA &amp; DevOps** | ![Nx Monorepos](https://img.shields.io/badge/Nx_Monorepos-0f172a?style=flat-square&logo=nx&logoColor=38bdf8) ![pnpm](https://img.shields.io/badge/pnpm_Workspaces-0f172a?style=flat-square&logo=pnpm&logoColor=F69220) ![Playwright E2E](https://img.shields.io/badge/Playwright_E2E-0f172a?style=flat-square&logo=testinglibrary&logoColor=2EAD33) ![Vitest](https://img.shields.io/badge/Vitest-0f172a?style=flat-square&logo=vitest&logoColor=a3e635) ![Jest](https://img.shields.io/badge/Jest_%26_RTL-0f172a?style=flat-square&logo=jest&logoColor=C21325) ![Rust Clippy & Audit](https://img.shields.io/badge/Cargo_Test_%26_Clippy_%26_Audit-0f172a?style=flat-square&logo=rust&logoColor=fb923c) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions_CI_CD-0f172a?style=flat-square&logo=githubactions&logoColor=60a5fa) ![Release Please](https://img.shields.io/badge/Release--Please_SemVer-0f172a?style=flat-square&logo=github&logoColor=e2e8f0) ![Gitleaks](https://img.shields.io/badge/Gitleaks_Security-0f172a?style=flat-square&logo=github&logoColor=fb7185) ![Docker](https://img.shields.io/badge/Docker-0f172a?style=flat-square&logo=docker&logoColor=38bdf8) ![Vercel](https://img.shields.io/badge/Vercel-0f172a?style=flat-square&logo=vercel&logoColor=white) ![AWS](https://img.shields.io/badge/AWS-0f172a?style=flat-square&logo=amazonwebservices&logoColor=FF9900) ![Linux](https://img.shields.io/badge/Linux-0f172a?style=flat-square&logo=linux&logoColor=fbbf24) ![Git](https://img.shields.io/badge/Git-0f172a?style=flat-square&logo=git&logoColor=F05032) ![Postman](https://img.shields.io/badge/Postman-0f172a?style=flat-square&logo=postman&logoColor=FF6C37) ![Storybook](https://img.shields.io/badge/Storybook-0f172a?style=flat-square&logo=storybook&logoColor=FF4785) ![Figma](https://img.shields.io/badge/Figma-0f172a?style=flat-square&logo=figma&logoColor=f472b6) |

---

<a id="github-telemetry"></a>
### 📊 GitHub Telemetry

<p align="center">
  <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=sakshamjaiswal1&theme=tokyonight" alt="GitHub Profile Summary" width="100%" />
</p>
<p align="center">
  <img src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=sakshamjaiswal1&theme=tokyonight" alt="GitHub Stats" />
  <img src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=sakshamjaiswal1&theme=tokyonight" alt="Top Languages" />
</p>

---

<div align="center">
  <a href="mailto:sjais973@gmail.com">
    <img src="./assets/footer.svg" alt="Built to ship. Engineered to scale." width="100%" />
  </a>
</div>
