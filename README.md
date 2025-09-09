# ThreatFeed UI

A modern **Threat Intelligence Dashboard** built with **Next.js, React, TypeScript, and TailwindCSS**.  
It helps security analysts monitor and analyze Indicators of Compromise (IOCs) in real-time with a professional interface and advanced filtering options.

---

## 🔥 Preview

[![ThreatFeed UI Preview](https://github.com/bilalahmad8791/ThreatFeed-UI/blob/main/Screenshot.png)


---

## 🚀 Features

### Core Functionality
- Real-time feeds from **Blocklist.de**, **Spamhaus DROP**, and **Digitalside OSINT**
- Advanced multi-criteria filtering and intelligent search
- Severity-based distribution charts and trend analysis
- Export filtered data to **CSV/JSON**
- Professional dark-themed dashboard for analysts

### Technical Highlights
- **Next.js 14 (App Router)** for hybrid rendering
- **React 19** with concurrent features and modern hooks
- **TypeScript** strict type safety
- **TailwindCSS v4** for modern and responsive UI
- **SWR** for optimized fetching, caching, and revalidation
- **Recharts** for interactive charting

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+  
- npm or yarn package manager  

### Installation

```bash
# Clone the repository
git clone https://github.com/bilalahmad8791/ThreatFeed-UI.git
cd ThreatFeed-UI

# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# or
yarn dev
```

### Build for Production

```bash
npm run build
npm start
```

---

## 📐 Architecture

### Frontend Stack
- **Next.js 14** → App Router with server & client components  
- **React 19** → Concurrent rendering and hooks  
- **TypeScript** → Strict typing and IntelliSense support  
- **TailwindCSS v4** → Utility-first responsive design  
- **shadcn/ui** → Accessible UI components  
- **Recharts** → Data visualization  

### Data Management
- **SWR** → Fetching, caching, revalidation  
- **Local Storage** → Store preferences & filters  
- **Mock APIs** → Simulated threat intelligence feeds  
- **Real-time Updates** → Auto-refresh intervals  

---

## 📊 Key Components

- **Dashboard Layout** → Sidebar + main content  
- **IOC Table/Cards** → Sortable, filterable indicators  
- **Severity Distribution** → Pie & trend charts  
- **Activity Feed** → Real-time updates  
- **Configuration Panel** → Theme, refresh rate, preferences  

---

## ⚙️ Usage

### Navigation
- **Dashboard** → Overview with charts & trends  
- **Filters** → Create and save advanced presets  
- **Settings** → Manage refresh, display, notifications  
- **Export** → Download IOC data (CSV/JSON)  

### Filtering
- **Basic Search** → Quick keyword lookup  
- **Advanced Syntax** → e.g., `type:ip source:spamhaus tag:malware`  
- **Multi-criteria** → Type + Source + Severity + Date  
- **Saved Presets** → Reuse common filters  

---

## 📡 API Endpoints

### IOCs
```http
GET /api/iocs?limit=50&type=ip&source=spamhaus
POST /api/iocs   # refresh feeds
```

### Feeds Status
```http
GET /api/feeds
```

---

## 🗂️ Data Models

### IOC (Indicator of Compromise)
```ts
interface IOC {
  id: string
  value: string
  type: 'ip' | 'subnet' | 'url'
  source: 'blocklist.de' | 'spamhaus' | 'digitalside'
  timestamp: string
  severity?: 'low' | 'medium' | 'high' | 'critical'
  description?: string
  tags?: string[]
}
```

### Threat Feed
```ts
interface ThreatFeed {
  source: string
  lastUpdated: string
  count: number
  status: 'active' | 'inactive' | 'error'
}
```

---

## ⚡ Performance

- Virtualized tables for large datasets  
- Smart caching with SWR  
- Server-side pagination & filtering  
- Lazy loaded components  
- Error boundaries for safe rendering  

---

## 🔒 Security Features

- Input validation & sanitization  
- XSS protection  
- CSRF protection (Next.js built-in)  
- Secure headers (HSTS, CSP, etc.)  

---

## 🌍 Browser Support

- Chrome 90+  
- Firefox 88+  
- Safari 14+  
- Edge 90+  

---

## 🤝 Contributing

1. Fork the repo  
2. Create a feature branch → `git checkout -b feature/new-feature`  
3. Commit → `git commit -m 'Add new feature'`  
4. Push → `git push origin feature/new-feature`  
5. Open a Pull Request  

---

## 📜 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE) file for details.  

```
MIT License

Copyright (c) 2025 Bilal Ahmad
```
