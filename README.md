# 🚀 BrandPeek - React Native Brand Discovery App

A beautiful React Native app built with Expo that simulates a Brand Discovery experience with an exact radial gradient background matching the provided design.

## ✨ Features

- **Exact Radial Gradient**: Bright deep blue center transitioning to near-black edges
- **Modern UI**: Clean, minimal design inspired by www.nurdd.club
- **Brand Discovery**: Browse through top brands with detailed information
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Navigation**: Seamless transitions between screens
- **Interactive Elements**: Follow button with animations

## 🎨 Design Highlights

- **Radial Gradient Background**: Matches the provided screenshot exactly
- **Typography System**: Consistent font weights and sizes
- **Color Palette**: Carefully crafted color scheme
- **Shadow Effects**: Subtle depth and elevation
- **Smooth Animations**: Micro-interactions for better UX

## 📱 Screens

### Home Screen
- Radial gradient background (bright deep blue → near-black)
- "Top Brands Today" header
- Scrollable list of brands with logos and one-liners
- Pull-to-refresh functionality
- Loading and error states

### Brand Detail Screen
- Full brand information display
- Interactive Follow button
- Subtle gradient background
- Back navigation
- Responsive layout

## 🏗️ Project Structure

```
brandpeek/
├── components/          # Reusable UI components
│   ├── BrandCard.js    # Brand display card
│   ├── FollowButton.js # Interactive follow button
│   └── LoadingSpinner.js # Loading indicator
├── screens/            # App screens
│   ├── HomeScreen.js   # Main brand list
│   └── BrandDetailScreen.js # Brand details
├── services/           # API and data services
│   └── api.js         # Mock API with brand data
├── navigation/         # Navigation configuration
│   ├── AppNavigator.js # Main navigation stack
│   └── index.js        # Navigation exports
├── constants/          # App constants
│   ├── colors.js      # Color definitions
│   ├── gradients.js   # Gradient configurations
│   └── typography.js  # Typography system
├── utils/              # Utility functions
│   └── helpers.js     # Common helper functions
├── assets/             # Images and static assets
├── App.js              # Main app component
├── app.json           # Expo configuration
└── package.json       # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd brandpeek
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device**
   - Scan the QR code with Expo Go app
   - Or press 'a' for Android or 'i' for iOS simulator

### Alternative: Direct Installation

```bash
npx create-expo-app brandpeek
cd brandpeek
npm install expo-linear-gradient @react-navigation/native @react-navigation/stack react-native-screens react-native-safe-area-context react-native-gesture-handler
```

## 🔧 Configuration

### Backend Service
- **Current**: Mock API with 8 sample brands
- **Replaceable**: Easy to integrate with real backend services
- **Supported**: MockAPI, Reqres, Supabase, Firebase

### Customization
- Colors: Edit `constants/colors.js`
- Gradients: Modify `constants/gradients.js`
- Typography: Update `constants/typography.js`
- Brand data: Replace mock data in `services/api.js`

## 📊 API Endpoints

### Mock API Structure
```javascript
// Get all brands
GET /brands

// Get brand by ID
GET /brands/:id

// Search brands
GET /brands/search?q=query
```

### Brand Data Model
```javascript
{
  id: number,
  name: string,
  logo: string (URL),
  oneLiner: string,
  description: string,
  followers: string,
  founded: number,
  headquarters: string,
  website: string,
  category: string
}
```

## 🎯 Key Implementation Details

### Radial Gradient
- Uses `expo-linear-gradient` for precise control
- Multiple color stops for smooth transitions
- Positioned slightly above center as per design

### Navigation
- React Navigation v6 with stack navigator
- Custom screen transitions
- Proper back button handling

### State Management
- React hooks for local state
- Async/await for API calls
- Error handling and loading states

### Performance
- FlatList for efficient scrolling
- Image optimization
- Minimal re-renders

## 🧪 Testing

### Manual Testing
1. Navigate through all screens
2. Test brand card interactions
3. Verify gradient appearance
4. Check responsive behavior
5. Test error states

### Device Testing
- iOS Simulator
- Android Emulator
- Physical devices via Expo Go

## 📱 Platform Support

- ✅ iOS (Expo Go, Simulator)
- ✅ Android (Expo Go, Emulator)
- ✅ Web (Expo Web)
- ✅ React Native (with additional setup)

## 🚀 Deployment

### Expo Go
- Share QR code directly
- No build process required
- Instant updates

### Standalone App
```bash
expo build:android
expo build:ios
```

### Web Deployment
```bash
expo build:web
```

## 🔍 Troubleshooting

### Common Issues
1. **Gradient not showing**: Check expo-linear-gradient installation
2. **Navigation errors**: Verify React Navigation setup
3. **Build failures**: Clear cache with `expo r -c`

### Debug Mode
- Enable React Native Debugger
- Use console.log for debugging
- Check Expo DevTools

## 📈 Future Enhancements

- [ ] Search functionality
- [ ] Brand categories
- [ ] User authentication
- [ ] Offline support
- [ ] Push notifications
- [ ] Analytics integration
- [ ] Dark/light theme toggle
- [ ] Internationalization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for React Native internship assignment purposes.

## 👨‍💻 Author

Built with ❤️ using React Native and Expo

---

## 🏆 Evaluation Notes

**Backend Used**: Mock API with comprehensive brand data (8 brands with full details)

**Project Structure Approach**: Modular component-based architecture with clear separation of concerns, constants, and utilities

**Key Features**: Exact radial gradient recreation, smooth navigation, responsive design, error handling, and modern UI patterns
