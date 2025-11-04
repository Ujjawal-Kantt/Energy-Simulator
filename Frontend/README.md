# Virtual Power Plant Simulator

**"Harness. Balance. Sustain."**

A futuristic, interactive web application that simulates renewable energy generation and distribution in a virtual city. Optimize your energy mix, balance supply and demand, and compete on the global leaderboard for the most efficient clean energy city.

## Features

### Landing Page
- Animated city skyline with rotating wind turbines and glowing solar panels
- Dynamic day/night cycle toggle
- Smooth transitions between day and night themes
- Interactive about modal

### Main Simulation Dashboard

#### Energy Control Center (Left Panel)
- Real-time control sliders for Solar, Wind, Hydro, and Battery sources
- Animated icons that respond to energy output levels
- AI Auto-Balance mode for automatic optimization
- Helpful tooltips explaining each energy source

#### City Visualization (Center)
- 3D-like animated virtual city
- Buildings that glow based on power availability
- Spinning wind turbines with variable speed
- Dynamic weather effects (rain, clouds, storms)
- Real-time status indicators for energy balance
- Fossil backup activation alerts

#### Real-Time Metrics Panel (Right)
- Live statistics for demand, renewable output, fossil backup, and CO₂ emissions
- Circular progress meters for each energy source
- Dynamic charts:
  - Energy vs Demand line chart
  - CO₂ Emissions trend bar chart
  - Battery Charge area chart

### Simulation Controls (Bottom)
- 24-hour timeline with interactive slider
- Play/Pause simulation controls
- Reset functionality
- Visual progress indicators
- Time of day display

### Additional Features

#### Weather Control Panel
- Select weather conditions: Sunny, Cloudy, Windy, Rainy, Stormy
- Adjust temperature, wind speed, and cloud cover
- Weather directly affects energy generation

#### AI Optimization Advisor
- Real-time suggestions for balancing the grid
- Context-aware recommendations based on current conditions
- Alerts for energy deficits and surpluses

#### Results & Analytics Modal
- Comprehensive performance analysis after simulation
- Efficiency score with letter grade (A+ to F)
- Detailed metrics:
  - Average renewable energy percentage
  - Hours running fully green
  - CO₂ emissions and savings
  - Energy mix breakdown
- Achievement system with unlockable badges
- Automatic save to database

#### Global Leaderboard
- Compete with other users worldwide
- Sort by efficiency score or renewable percentage
- View achievements and simulation statistics
- Top 3 rankings with special medal display

## Technology Stack

- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: Zustand
- **Database**: Supabase
- **Backend**: Supabase (PostgreSQL with Row Level Security)

## Database Schema

### Tables
- **simulations**: Stores individual simulation runs with all metrics
- **leaderboard**: Aggregates best performances per user

## Energy Simulation Logic

The app uses a realistic energy simulation engine that considers:
- Time of day (solar output peaks at midday)
- Weather conditions (clouds reduce solar, wind increases wind power)
- Demand patterns (peaks in morning and evening)
- Battery charging and discharging
- Fossil fuel backup activation during deficits

## Color Scheme

The app uses a futuristic "digital eco" theme:
- Deep navy/black background
- Glowing green, cyan, and yellow accents
- Energy-specific colors:
  - Solar: Amber/Yellow (#FFA500)
  - Wind: Sky Blue (#00BFFF)
  - Hydro: Aqua (#00CED1)
  - Battery: Lime Green (#7FFF00)
  - Fossil: Red/Orange (#FF4500)

## Animations

- Particle effects for energy flow
- Floating clouds with parallax
- Rotating wind turbines
- Pulsing sun/moon
- Smooth transitions between all states
- Glowing effects on interactive elements
- Building lights that dim/brighten based on power

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Achievements

Unlock special badges by completing challenges:
- **Solar Dominator**: 90%+ renewable with 20+ hours fully green
- **Eco Hero**: 24 hours of 100% renewable energy
- **Sun Harvester**: 80%+ average solar output
- **Wind Master**: 80%+ average wind output
- **Zero Emissions**: 100% renewable energy average
- **Veteran Simulator**: Complete 10+ simulations
- **Perfect Balance**: Achieve 50-55% renewable percentage

## Future Enhancements

- User authentication for persistent profiles
- Advanced weather patterns with forecasting
- Energy storage optimization algorithms
- Grid stability mechanics
- Seasonal variations
- Multiplayer competitions
- Custom city configurations
