# 🗺️ Turkey Election Analysis Platform

> An interactive, data-driven web platform for visualizing and analyzing Turkish general election results from 2002 to 2023.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)](https://leafletjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Built with Claude Code](https://img.shields.io/badge/Built%20with-Claude%20Code-blueviolet?logo=anthropic)](https://claude.ai/code)

---

## 📌 Overview

The **Turkey Election Analysis Platform** is a fully interactive web application that allows users to explore Turkish parliamentary election results across all 81 provinces from 2002 to 2023. Navigate through elections with a year slider, click on any province for a detailed breakdown, and observe shifting political landscapes through dynamic color-coded maps.

---

## ✨ Features

- **🗺️ Interactive Map** — Leaflet-powered map of Turkey with all 81 provinces rendered as color-coded markers indicating the winning party per election year.
- **📅 Year Selector** — Smooth slider and quick-access buttons to switch between 6 election years: 2002, 2007, 2011, 2015, 2018, and 2023.
- **🏛️ Province Detail Modal** — Click any province to open an animated modal with:
  - Winning party, vote percentage, and turnout
  - Bar chart of all party results (powered by Recharts)
  - Visual vote-share progress bars
- **📊 National Statistics Panel** — Live pie chart showing province-win distribution per party, plus national turnout and registered voter count.
- **🎨 Party Color Legend** — Dynamically updates to show only the parties active in the selected election year.
- **🌙 Dark Theme UI** — Sleek, modern dark interface with smooth animations and responsive layout.
- **📱 Responsive Design** — Works on desktop, tablet, and mobile screens.

---

## 📸 Screenshots

> _Screenshots will be added here._

| Map View | Province Detail Modal |
|----------|-----------------------|
| _(screenshot)_ | _(screenshot)_ |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://reactjs.org/) | 18 | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | 5 | Type safety |
| [Vite](https://vitejs.dev/) | 6 | Build tool & dev server |
| [Leaflet](https://leafletjs.com/) + [React-Leaflet](https://react-leaflet.js.org/) | 1.9 / 4.x | Interactive map rendering |
| [Recharts](https://recharts.org/) | 2.x | Bar charts & pie charts |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v8 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/turkey-election-analysis.git

# Navigate into the project directory
cd turkey-election-analysis

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📖 Usage Guide

1. **Select an Election Year** — Use the year buttons or drag the slider at the top of the map to switch between election years (2002–2023). The map and statistics update instantly.

2. **Explore the Map** — Each circle on the map represents a province. The color indicates the winning party:
   - 🟠 **Orange** — AKP (Justice and Development Party)
   - 🔴 **Red** — CHP (Republican People's Party)
   - 🟣 **Purple** — HDP (Peoples' Democratic Party)
   - 🟤 **Dark Red** — MHP (Nationalist Movement Party)
   - 🔵 **Blue** — İYİ Parti (Good Party)
   - _(and more, depending on the year)_

3. **View Province Details** — Click on any province circle to open a detailed modal showing vote breakdown, charts, and turnout data.

4. **Read National Stats** — The left sidebar shows how many provinces each party won in the selected year, along with national turnout figures.

---

## 📁 Project Structure

```
turkey-election-analysis/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx               # React entry point
    ├── App.tsx                # Root component & layout
    ├── App.css                # Global dark-theme styles
    ├── types/
    │   └── index.ts           # TypeScript interfaces & party data
    ├── data/
    │   └── elections.ts       # 2002–2023 election dataset (all 81 provinces)
    └── components/
        ├── TurkeyMap.tsx      # Leaflet map with interactive markers
        ├── YearSlider.tsx     # Year selector (slider + buttons)
        ├── ProvinceModal.tsx  # Province detail modal with charts
        ├── Legend.tsx         # Dynamic party color legend
        └── NationalStats.tsx  # Pie chart & national statistics
```

---

## 📊 Data Sources

The election data included in this project is sourced from publicly available Turkish electoral records. For production use or academic research, verify results against official sources:

- [Yüksek Seçim Kurulu (YSK)](https://www.ysk.gov.tr/) — Supreme Electoral Council of Turkey
- [TÜİK](https://www.tuik.gov.tr/) — Turkish Statistical Institute

> **Note:** The dataset is simplified for demonstration purposes. Some province-level results for smaller elections are approximated.

---

## 🤝 Contributing

Contributions are welcome! Here are some ways to help:

- Add more accurate province-level data
- Improve the map with GeoJSON polygon boundaries
- Add presidential election data (2014, 2018, 2023)
- Add local election data (municipal elections)
- Implement time-lapse animation mode

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "Add: your feature description"
git push origin feature/your-feature-name
# Open a Pull Request
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgements

- Map tiles provided by [CartoDB](https://carto.com/) (Dark Matter theme)
- Built with **[Claude Code](https://claude.ai/code)** by Anthropic — an AI-powered CLI for software engineering

---

<p align="center">
  <sub>Built with ❤️ and <a href="https://claude.ai/code">Claude Code</a></sub>
</p>
