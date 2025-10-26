# CalPac - Calorie Tracker App

A modern, intuitive calorie tracking app built with React Native that helps you monitor your daily nutrition and achieve your health goals.

## Features

- 🍎 **Food Search & Logging**: Search and add food items with detailed nutritional information
- 📊 **Daily Progress Tracking**: Monitor your calorie intake and macronutrient distribution
- 🍽️ **Meal Management**: Organize your food intake by meals (breakfast, lunch, dinner, snacks)
- 📈 **Progress Analytics**: View detailed progress charts and statistics
- 👤 **Profile Management**: Set up your personal profile and health goals
- 💾 **Data Persistence**: Your data is saved locally using AsyncStorage

## Screenshots

The app includes five main screens:
- **Home**: Daily overview with calorie progress and quick stats
- **Search**: Find and add food items to your meals
- **Meals**: View and manage your daily meals
- **Progress**: Detailed analytics and progress tracking
- **Profile**: Manage your personal information and goals

## Installation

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

## Project Structure

```
CalPac/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── FoodSearchScreen.tsx
│   │   ├── MealsScreen.tsx
│   │   ├── ProgressScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/           # Business logic and data services
│   │   └── CalorieService.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   └── App.tsx             # Main app component
├── android/                # Android-specific files
├── ios/                    # iOS-specific files
└── package.json
```

## Key Features Implementation

### Data Models
- **FoodItem**: Represents food items with nutritional information
- **MealEntry**: Individual food entries within meals
- **Meal**: Collection of food entries for specific meal times
- **DailyProgress**: Daily tracking data and goals
- **UserProfile**: User information and health goals

### Services
- **CalorieService**: Handles all data operations including:
  - Food search and management
  - Meal entry operations
  - Progress tracking
  - User profile management
  - Data persistence with AsyncStorage

### Navigation
- Bottom tab navigation with 5 main screens
- Material Design icons for intuitive navigation
- Consistent theming with green color scheme

## Technologies Used

- **React Native**: Cross-platform mobile development
- **TypeScript**: Type-safe JavaScript
- **React Navigation**: Navigation library
- **AsyncStorage**: Local data persistence
- **React Native Vector Icons**: Icon library
- **React Native Safe Area Context**: Safe area handling

## Development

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

## Future Enhancements

- [ ] Barcode scanning for food items
- [ ] Integration with nutrition databases (USDA, etc.)
- [ ] Social features and sharing
- [ ] Advanced analytics and insights
- [ ] Meal planning and recipes
- [ ] Water intake tracking
- [ ] Exercise tracking integration
- [ ] Cloud sync and backup
- [ ] Dark mode support
- [ ] Multiple language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the repository.

---

**CalPac** - Track your calories, achieve your goals! 🎯
