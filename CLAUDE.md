# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Chinese name generation tool (中文取名神器) - a smart H5 web application that generates meaningful Chinese names based on traditional Chinese culture and modern algorithms. The application combines five elements (五行), zodiac signs (生肖), poetry, and phonetic harmony to recommend suitable names.

## Development Commands

Since this is a pure frontend HTML/CSS/JavaScript application with no build system:

- **Run locally**: Open `index.html` directly in a web browser or use a local web server
- **Test**: Manual testing through the web interface
- **Deploy**: Copy files to any static web hosting service

## Architecture

### Core Components

1. **index.html** - Main application structure with navigation, forms, and result display areas
2. **app.js** - Main application logic (~28KB), handles user interactions, form processing, and name generation
3. **bazi.js** - Core Chinese astrology algorithm (~17KB), calculates eight characters (八字) based on birth time
4. **data.js** - Database of Chinese characters, surnames, and cultural data (~15KB)
5. **style.css** - Styling with traditional Chinese aesthetic

### Key Algorithms

- **BaziCalculator** (bazi.js:2) - Calculates four pillars of destiny (年柱, 月柱, 日柱, 时柱) from birth datetime
- **Name Generation** (app.js) - Multi-dimensional scoring system considering:
  - Phonetic harmony (30%)
  - Meaning and cultural significance (25%)
  - Five elements compatibility (20%)
  - Zodiac compatibility (15%)
  - Cultural depth (10%)

### Data Structure

The app uses localStorage for favorites and includes:
- 100+ common surnames
- Character database categorized by five elements, gender, and meanings
- Zodiac information with traits and element associations
- Poetry and classical literature references

### Features

- Input forms for surname, gender, birth time (with lunar/solar option)
- Real-time bazi analysis display
- Paginated name results with detailed analysis
- Favorites system with local storage
- Responsive design for mobile and desktop
- Modal dialogs for detailed name analysis

## File Structure

```
NameGeneratingTool/
├── index.html          # Main application page
├── style.css           # Traditional Chinese styling
├── app.js              # Core application logic
├── bazi.js             # Eight characters calculation
├── data.js             # Character and cultural database
├── README.md           # Project documentation
└── 需求设计文档.md      # Detailed requirements document
```

## Browser Support

- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- Requires ES6+ JavaScript support
- Responsive design optimized for mobile first

## Development Notes

- No external dependencies - pure vanilla JavaScript
- No build process required
- All data is self-contained
- Uses Chinese traditional color schemes and typography
- Form validation and error handling built-in
- Pagination system for name results
- Local storage for user preferences and favorites