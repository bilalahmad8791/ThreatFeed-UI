# Threat Intelligence Dashboard

A professional cybersecurity threat intelligence monitoring platform built with Next.js, React, TypeScript, and TailwindCSS.

## Features

### Core Functionality
- **Real-time Threat Intelligence Feeds**: Monitor IOCs from Blocklist.de, Spamhaus DROP, and Digitalside OSINT
- **Advanced Filtering & Search**: Multi-criteria filtering with saved presets and intelligent search suggestions
- **Interactive Dashboard**: Professional dark-themed interface optimized for security analysts
- **Data Visualization**: Trend charts, severity distribution, and activity feeds
- **Export Capabilities**: CSV/JSON export with customizable field selection

### Technical Features
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Performance Optimized**: SWR for efficient data fetching and caching
- **Error Handling**: Comprehensive error boundaries and loading states
- **Accessibility**: WCAG AA compliant with proper ARIA labels
- **Type Safety**: Full TypeScript implementation with strict typing

## Architecture

### Frontend Stack
- **Next.js 14**: App Router with server and client components
- **React 19**: Modern hooks and concurrent features
- **TypeScript**: Strict type checking and IntelliSense
- **TailwindCSS v4**: Utility-first styling with semantic design tokens
- **shadcn/ui**: Accessible component library
- **Recharts**: Data visualization and charting

### Data Management
- **SWR**: Data fetching, caching, and synchronization
- **Local Storage**: Persistent user preferences and filter presets
- **Mock APIs**: Simulated threat intelligence feeds
- **Real-time Updates**: Configurable auto-refresh intervals

### Key Components
- **Dashboard Layout**: Sidebar navigation with main content area
- **IOC Table/Cards**: Sortable, filterable threat indicator displays
- **Advanced Filters**: Multi-criteria filtering with saved presets
- **Activity Feed**: Real-time threat intelligence updates
- **Performance Metrics**: System health and reliability monitoring
- **Configuration System**: Comprehensive settings management

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd threat-intelligence-dashboard
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Start development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Usage

### Dashboard Navigation
- **Main Dashboard**: Overview of threat intelligence with statistics and trends
- **Settings Page**: Configure refresh intervals, display preferences, and notifications
- **Advanced Filters**: Create and save custom filter presets
- **Export Functions**: Download filtered data in multiple formats

### Configuration Options
- **Auto Refresh**: Enable/disable automatic feed updates (1-60 minutes)
- **Display Preferences**: Choose between table and card views
- **Theme Settings**: Light, dark, or system theme
- **Page Size**: Customize items per page (25-200)
- **Notification Settings**: Configure alert preferences

### Filtering & Search
- **Basic Search**: Text-based search across IOC values and descriptions
- **Advanced Syntax**: Use `type:ip`, `source:spamhaus`, `tag:malware` for targeted searches
- **Multi-criteria Filters**: Combine type, source, severity, and date range filters
- **Saved Presets**: Create and reuse common filter combinations

## API Endpoints

### IOCs Endpoint
\`\`\`
GET /api/iocs?limit=50&offset=0&type=ip&source=spamhaus
POST /api/iocs (refresh feeds)
\`\`\`

### Feeds Status
\`\`\`
GET /api/feeds
\`\`\`

## Data Models

### IOC (Indicator of Compromise)
\`\`\`typescript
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
\`\`\`

### Threat Feed
\`\`\`typescript
interface ThreatFeed {
  source: string
  lastUpdated: string
  count: number
  status: 'active' | 'inactive' | 'error'
}
\`\`\`

## Performance Considerations

- **Efficient Rendering**: Virtualized tables for large datasets
- **Smart Caching**: SWR with configurable cache duration
- **Optimized Queries**: Server-side filtering and pagination
- **Lazy Loading**: Components loaded on demand
- **Error Boundaries**: Isolated error handling prevents cascade failures

## Security Features

- **Input Validation**: All user inputs sanitized and validated
- **XSS Protection**: Proper escaping of dynamic content
- **CSRF Protection**: Built-in Next.js security features
- **Content Security Policy**: Restrictive CSP headers
- **Secure Headers**: HSTS, X-Frame-Options, etc.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- **shadcn/ui**: Beautiful and accessible component library
- **Recharts**: Powerful charting library for React
- **Lucide Icons**: Comprehensive icon set
- **Vercel**: Deployment and hosting platform
