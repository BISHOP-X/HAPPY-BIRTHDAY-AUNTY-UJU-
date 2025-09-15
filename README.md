# 🎂 Happy Birthday Aunt Uju! - A Digital Tribute

A beautiful, interactive birthday tribute application celebrating the amazing woman who has blessed our family with her love, wisdom, and endless kindness.

## ✨ About This Project

This heartfelt digital tribute is a 7-page journey through the impact Aunt Uju has had on my life. From believing in my dreams to being my guardian angel across the miles, this application tells her story through elegant animations, warm visuals, and meaningful messages.

### 🎨 Features

- **Interactive Storytelling**: 7 beautifully crafted pages with typewriter animations
- **Elegant Design**: Warm gold, rose, and peach color palette with smooth transitions
- **Mobile Responsive**: Optimized for all devices from mobile to desktop
- **Custom Animations**: Floating hearts, confetti effects, and golden glow animations
- **Spiritual Messages**: Thoughtful references to God's blessings throughout
- **Photo Integration**: Placeholder for adding Aunt Uju's photo to complete the tribute

### 📖 The Story Journey

1. **Welcome** - A warm birthday greeting
2. **Dreams** - How she believed in my dreams when I couldn't afford to chase them
3. **Sacrifice** - Every sacrifice she made for my education shaped who I am today
4. **Investment** - She didn't just help financially, she invested in my future
5. **Home** - Her love reached me across the miles and became my refuge
6. **Angel** - She's not just my aunt, she's my guardian angel
7. **Final** - The grand celebration with space for her photo

## 🛠️ Built With

- **React 18** - Modern frontend framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library
- **Radix UI** - Primitive components for accessibility
- **Lucide React** - Beautiful icon library
- **React Router** - Client-side routing

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd aunt-uju-birthday-tribute
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:8080`
   - The tribute will automatically load

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build in development mode
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎯 Customization

### Adding Aunt Uju's Photo

1. Replace the placeholder in `Page7Final.tsx`
2. Add the image to the `src/assets/` folder
3. Update the import path and image source

### Personalizing Messages

All page content can be found in `src/components/pages/`:
- `Page1Welcome.tsx` - Opening greeting
- `Page2Dreams.tsx` - Dreams and aspirations
- `Page3Sacrifice.tsx` - Educational sacrifices
- `Page4Investment.tsx` - Financial and emotional investment
- `Page5Home.tsx` - Long-distance love and support
- `Page6Angel.tsx` - Guardian angel tribute
- `Page7Final.tsx` - Final celebration and photo

### Styling Customization

- **Colors**: Modify the color palette in `tailwind.config.ts`
- **Typography**: Update font families and sizes in `src/index.css`
- **Animations**: Customize effects in the `src/components/animations/` folder

## 📁 Project Structure

```
src/
├── components/
│   ├── BirthdayTribute.tsx     # Main orchestrator component
│   ├── animations/             # Custom animation components
│   │   ├── ConfettiEffect.tsx
│   │   ├── FloatingElements.tsx
│   │   └── TypewriterText.tsx
│   ├── pages/                  # Individual story pages
│   │   ├── Page1Welcome.tsx
│   │   ├── Page2Dreams.tsx
│   │   ├── Page3Sacrifice.tsx
│   │   ├── Page4Investment.tsx
│   │   ├── Page5Home.tsx
│   │   ├── Page6Angel.tsx
│   │   └── Page7Final.tsx
│   └── ui/                     # shadcn/ui components
├── assets/                     # Images and media files
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
└── pages/                      # Route components
```

## 🎨 Design System

### Color Palette
- **Gold** (`#FFD700`) - Primary celebration color
- **Rose** (`#F4A6A6`) - Warm love and affection
- **Peach** (`#FFAA80`) - Comfort and joy
- **Cream** (`#FEF7E0`) - Elegant background

### Typography
- **Primary**: Cormorant Garamond (serif) - Elegant headings
- **Secondary**: Inter (sans-serif) - Clean body text

### Animations
- **Typewriter Effect** - Progressive text revelation
- **Floating Elements** - Continuous background animations
- **Golden Glow** - Pulsing highlights and borders
- **Smooth Transitions** - 700ms ease-in-out page changes

## 💝 The Heart Behind This Project

This tribute was created with love to honor Aunt Uju - a woman whose kindness knows no boundaries, whose faith moved mountains, and whose love transcended distance. Every animation, every word, every color was chosen to reflect the warmth and joy she brings to our lives.

From believing in dreams that seemed impossible to being a guardian angel across continents, Aunt Uju represents the very best of family love. This digital tribute is a small token of appreciation for a woman who has given so much.

## 🙏 Acknowledgments

- Built with gratitude for Aunt Uju's endless love and support
- Inspired by the power of family bonds that transcend distance
- Created as a celebration of the amazing woman who changed my life

---

**Made with ❤️ for the most amazing aunt in the world!**
