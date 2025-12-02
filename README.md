# CalPac - Food Calorie Tracker

A modern, intuitive calorie tracking app built with React Native that helps you monitor your daily nutrition and achieve your health goals. Inspired by Cal AI - Food Calorie Tracker.

## ✨ Features

- 🍎 **Food Logging**: Easily add food items with calorie information
- 📊 **Daily Progress Tracking**: Monitor your daily calorie intake with a beautiful visual progress bar
- 🍽️ **Meal Management**: Organize your food intake by meal types (Breakfast, Lunch, Dinner, Snack)
- 📈 **Statistics & Analytics**: View detailed statistics including daily goal, today's intake, weekly average, and total tracking days
- 📉 **Weekly Chart**: Visual weekly overview with interactive charts
- 🔍 **Meal Breakdown**: See your calories broken down by meal type for the day
- 👤 **Profile Management**: Personal profile with editable calorie goals and settings
- 💾 **Data Persistence**: Your data is saved locally using AsyncStorage
- 🚀 **Quick Add**: Pre-filled common foods for fast logging with beautiful icons
- 🎨 **Modern UI**: Beautiful, clean interface with smooth animations and intuitive design
- 🎯 **Goal Setting**: Set and update your daily calorie goals with a simple modal

## 🎨 New Design Features

- **Beautiful Color Palette**: Modern teal (#4ECDC4) accent color scheme
- **Weekly Chart**: Visual representation of your calorie intake over the past 7 days
- **Meal Icons**: Emojis for breakfast, lunch, dinner, and snacks
- **Enhanced Cards**: Rounded corners, shadows, and better spacing
- **Progress Circles**: Visual progress indicators with percentage display
- **Modern Tab Bar**: Elevated tab navigation with icons
- **Empty States**: Friendly messages when no data is available
- **Smart Notifications**: Context-aware alerts and confirmations

## 📱 Screens

### Home Screen
- Today's calorie intake with visual progress bar
- Daily breakdown by meal type (Breakfast, Lunch, Dinner, Snack)
- Weekly chart showing calorie patterns
- List of today's meals with long-press to delete
- Beautiful stat cards with icons

### Add Food Screen
- Meal type selector with emojis
- Food name and calorie input
- Quick add section with 8 common foods
- Modern form design with helpful placeholders
- Context-aware button states

### Profile Screen
- User avatar with verified badge
- Today's progress card with circular indicator
- Comprehensive statistics grid
- Editable daily goal via modal
- Settings menu with functional options

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd CalPac
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the app**

   For Android:
   ```bash
   npm run android
   ```

   For iOS:
   ```bash
   npm run ios
   ```

## 📂 Project Structure

```
CalPac/
├── src/
│   ├── context/            # React Context for state management
│   │   └── CalorieContext.tsx
│   ├── screens/            # App screens
│   │   ├── HomeScreen.tsx      # Main dashboard
│   │   ├── AddFoodScreen.tsx   # Add food items
│   │   └── ProfileScreen.tsx   # User profile & stats
│   └── App.tsx             # Main app component
├── android/                # Android-specific files
├── ios/                    # iOS-specific files
└── package.json
```

## 🔧 Key Features Implementation

### Data Management
- **CalorieContext**: Global state management using React Context
  - Meal storage and retrieval
  - Daily calorie goal management
  - Weekly average calculations
  - AsyncStorage integration for data persistence

### Meal Structure
Each meal includes:
- `id`: Unique identifier
- `name`: Food item name
- `calories`: Calorie count
- `mealType`: Breakfast, Lunch, Dinner, or Snack
- `date`: Date of meal
- `time`: Time of meal

### Features
- **Long press to delete**: Long press any meal on the home screen to delete it
- **Real-time updates**: All screens update in real-time when meals are added or deleted
- **Weekly analytics**: Automatic calculation of weekly calorie averages
- **Daily tracking**: Track your progress with visual progress bar and charts
- **Modal interactions**: Smooth modal for goal updates
- **Quick add**: Tap to fill in food name and calories instantly

## 🛠️ Technologies Used

- **React Native 0.73.9**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript
- **React Navigation 6.x**: Navigation with bottom tabs
- **AsyncStorage**: Local data persistence
- **React Context**: Global state management
- **React Native Safe Area Context**: Safe area handling
- **React Native Vector Icons**: Beautiful icons (future enhancement)

## 💻 Development

### Available Scripts

- `npm start`: Start the Metro bundler
- `npm run android`: Run on Android device/emulator
- `npm run ios`: Run on iOS device/simulator
- `npm test`: Run tests
- `npm run lint`: Run ESLint

### Code Style

The project follows React Native and TypeScript best practices:
- Functional components with hooks
- TypeScript for type safety
- Consistent naming conventions
- Proper error handling
- Responsive design principles
- Modern UI/UX patterns

## 🎯 Future Enhancements

- [ ] Barcode scanning for food items
- [ ] Integration with nutrition databases (USDA, etc.)
- [ ] Social features and sharing
- [ ] Advanced analytics and insights with charts
- [ ] Meal planning and recipes
- [ ] Water intake tracking
- [ ] Exercise tracking integration
- [ ] Cloud sync and backup
- [ ] Dark mode support
- [ ] Multiple language support
- [ ] Voice input for food logging
- [ ] Photo recognition for food items
- [ ] Meal templates and favorites
- [ ] Export data to CSV/PDF

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💬 Support

For support and questions, please open an issue in the repository.

## 🙏 Acknowledgments

- Inspired by Cal AI - Food Calorie Tracker
- Built with React Native and modern design principles
- Uses AsyncStorage for local data persistence

---

**CalPac** - Track your calories, achieve your goals! 🎯

*Built with ❤️ using React Native*
