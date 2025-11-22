# 🧠 Memory Master - Interactive Memory Puzzle Game

A beautiful, modern memory puzzle game built with React + Vite featuring stunning animations, multiple difficulty levels, and an engaging user experience perfect for showcasing in interviews.

![Memory Master Game](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.0-green) ![Status](https://img.shields.io/badge/Status-Production%20Ready-success)

## ✨ Features

### 🎮 Core Gameplay
- **Multiple Difficulty Levels**: Easy (4 pairs), Medium (6 pairs), Hard (8 pairs)
- **Smart Scoring System**: Based on time and moves with bonus points
- **Real-time Timer**: Track your performance
- **Move Counter**: Monitor your efficiency
- **Win Detection**: Automatic game completion with celebration

### 🎨 Visual Excellence
- **Modern Glassmorphism Design**: Beautiful translucent UI elements
- **Smooth Animations**: 3D card flips, hover effects, and transitions
- **Gradient Backgrounds**: Eye-catching color schemes
- **Confetti Celebration**: Particle effects on game completion
- **Responsive Design**: Perfect on desktop, tablet, and mobile

### 🔊 Audio Experience
- **Dynamic Sound Effects**: Card flip, match, and win sounds
- **Web Audio API**: Browser-native audio generation
- **Toggle Option**: Enable/disable sounds as needed

### 🏆 User Experience
- **Player Profiles**: Personalized gaming experience
- **Progress Tracking**: Visual feedback on game progress
- **Accessibility**: ARIA labels and keyboard navigation
- **Performance Optimized**: Smooth 60fps animations

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd memory_game
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎯 How to Play

1. **Enter Your Name**: Personalize your gaming experience
2. **Choose Difficulty**: Select from Easy, Medium, or Hard
3. **Start Playing**: Click tiles to reveal hidden emojis
4. **Find Matches**: Remember locations and match pairs
5. **Win the Game**: Match all pairs to complete the level
6. **Beat Your Score**: Try to complete with fewer moves and faster time

## 🛠️ Technical Architecture

### Project Structure
```
src/
├── components/
│   ├── Board.jsx          # Game board logic and state management
│   └── Tile.jsx           # Individual tile component with animations
├── utils/
│   └── sounds.js          # Web Audio API sound effects
├── App.jsx                # Main application component
├── main.jsx              # React entry point
└── styles.css            # Global styles and animations
```

### Key Technologies
- **React 18**: Modern React with hooks and functional components
- **Vite**: Lightning-fast build tool and dev server
- **CSS3**: Advanced animations, gradients, and glassmorphism
- **Web Audio API**: Dynamic sound generation
- **ES6+**: Modern JavaScript features

### Performance Features
- **Optimized Rendering**: Efficient state updates and re-renders
- **CSS Animations**: Hardware-accelerated transitions
- **Lazy Loading**: Components loaded on demand
- **Memory Management**: Proper cleanup of audio contexts

## 🎨 Design System

### Color Palette
- **Primary**: `#667eea` (Soft Blue)
- **Secondary**: `#764ba2` (Purple)
- **Accent**: `#f093fb` (Pink)
- **Success**: `#4ade80` (Green)
- **Background**: Linear gradients with glassmorphism

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 400, 500, 600, 700
- **Responsive Scaling**: Fluid typography

### Animations
- **Card Flips**: 3D CSS transforms
- **Hover Effects**: Smooth scale and shadow transitions
- **Win Celebration**: Confetti particles and pulse effects
- **Loading States**: Skeleton screens and fade-ins

## 📱 Responsive Design

- **Desktop**: Full 6-column grid layout
- **Tablet**: 4-column responsive grid
- **Mobile**: 3-column compact layout
- **Touch Optimized**: Larger touch targets on mobile

## 🚀 Deployment

### Vercel (Recommended)
1. Connect repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Deploy automatically on push

### Other Platforms
- **Netlify**: Drag and drop `dist` folder
- **GitHub Pages**: Use `gh-pages` package
- **AWS S3**: Static website hosting

## 🔧 Customization

### Adding New Emojis
```javascript
// In Board.jsx
const EMOJIS = ['🍎','🍌','🍇','🍓','🍑','🍍','🥝','🍉','🎮','🎯']
```

### Modifying Difficulty
```javascript
// In App.jsx
const difficultySettings = {
  easy: { pairs: 4, gridCols: 4 },
  medium: { pairs: 6, gridCols: 4 },
  hard: { pairs: 8, gridCols: 4 },
  expert: { pairs: 12, gridCols: 6 } // Add new difficulty
}
```

### Customizing Colors
```css
/* In styles.css */
:root {
  --primary: #your-color;
  --secondary: #your-color;
  --accent: #your-color;
}
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Game starts correctly with player name
- [ ] All difficulty levels work
- [ ] Cards flip and match properly
- [ ] Timer and move counter update
- [ ] Win condition triggers celebration
- [ ] Responsive design on all devices
- [ ] Sound effects play (if enabled)
- [ ] Restart functionality works

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning, interviews, or personal projects.

## 🎯 Interview Highlights

This project demonstrates:
- **Modern React Patterns**: Hooks, functional components, state management
- **CSS Mastery**: Advanced animations, responsive design, glassmorphism
- **User Experience**: Intuitive interface, accessibility, performance
- **Code Quality**: Clean architecture, reusable components, documentation
- **Problem Solving**: Game logic, state management, edge cases
- **Performance**: Optimized rendering, memory management

---

**Built with ❤️ for showcasing modern web development skills**
