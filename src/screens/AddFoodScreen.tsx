import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import CalorieContext from '../context/CalorieContext';

const AddFoodScreen = () => {
  const context = useContext(CalorieContext);
  
  if (!context) {
    return null;
  }

  const {addMeal, dailyGoal} = context;
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [mealType, setMealType] = useState('Breakfast');

  const mealTypes = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];

  const handleAddFood = () => {
    if (!foodName.trim() || !calories.trim()) {
      Alert.alert('Missing Information', 'Please fill in all fields');
      return;
    }

    const cal = parseInt(calories, 10);
    if (isNaN(cal) || cal < 0) {
      Alert.alert('Invalid Input', 'Please enter a valid calorie amount');
      return;
    }

    addMeal({
      name: foodName.trim(),
      calories: cal,
      mealType: mealType,
    });

    Alert.alert('Success! 🎉', `${foodName} (${cal} cal) has been added to your ${mealType}!`);
    setFoodName('');
    setCalories('');
    setMealType('Breakfast');
  };

  const quickAddItems = [
    {name: 'Apple', calories: 52, icon: '🍎'},
    {name: 'Banana', calories: 89, icon: '🍌'},
    {name: 'Chicken Breast', calories: 231, icon: '🍗'},
    {name: 'Rice (1 cup)', calories: 206, icon: '🍚'},
    {name: 'Egg', calories: 72, icon: '🥚'},
    {name: 'Salmon', calories: 206, icon: '🐟'},
    {name: 'Salad', calories: 25, icon: '🥗'},
    {name: 'Bread', calories: 79, icon: '🍞'},
  ];

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Add Food</Text>
        <Text style={styles.subtitle}>Log what you're eating</Text>
      </View>

      {/* Main Form */}
      <View style={styles.form}>
        {/* Meal Type Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Meal Type</Text>
          <View style={styles.mealTypeContainer}>
            {mealTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.mealTypeButton,
                  mealType === type && styles.mealTypeButtonActive,
                ]}
                onPress={() => setMealType(type)}>
                <Text 
                  style={[
                    styles.mealTypeEmoji,
                    mealType === type && styles.mealTypeEmojiActive,
                  ]}>
                  {type === 'Breakfast' ? '🌅' : 
                   type === 'Lunch' ? '🌞' : 
                   type === 'Dinner' ? '🌙' : '🍿'}
                </Text>
                <Text
                  style={[
                    styles.mealTypeText,
                    mealType === type && styles.mealTypeTextActive,
                  ]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Food Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Food Name</Text>
          <TextInput
            style={styles.input}
            placeholder="What did you eat?"
            value={foodName}
            onChangeText={setFoodName}
            placeholderTextColor="#C7C7CC"
          />
        </View>

        {/* Calories */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Calories</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            value={calories}
            onChangeText={setCalories}
            keyboardType="numeric"
            placeholderTextColor="#C7C7CC"
          />
        </View>

        {/* Add Button */}
        <TouchableOpacity 
          style={[styles.addButton, (!foodName.trim() || !calories.trim()) && styles.addButtonDisabled]} 
          onPress={handleAddFood}
          disabled={!foodName.trim() || !calories.trim()}>
          <Text style={styles.addButtonText}>Add to {mealType}</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Add Section */}
      <View style={styles.quickAddSection}>
        <Text style={styles.sectionTitle}>Quick Add</Text>
        <Text style={styles.sectionSubtitle}>Tap to fill in details</Text>
        
        <View style={styles.quickAddGrid}>
          {quickAddItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickAddItem}
              onPress={() => {
                setFoodName(item.name);
                setCalories(item.calories.toString());
              }}>
              <View style={styles.quickAddIcon}>
                <Text style={styles.quickAddIconText}>{item.icon}</Text>
              </View>
              <Text style={styles.quickAddName} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={styles.quickAddCalories}>
                {item.calories} cal
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {foodName && calories && (
          <TouchableOpacity 
            style={styles.quickAddConfirmButton}
            onPress={handleAddFood}>
            <Text style={styles.quickAddConfirmText}>
              ✓ Add {foodName} ({calories} cal)
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 12,
  },
  input: {
    height: 56,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#1D1D1F',
    backgroundColor: '#F9F9F9',
  },
  mealTypeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  mealTypeButton: {
    flex: 1,
    minWidth: '22%',
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: '#F9F9F9',
    borderWidth: 2,
    borderColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mealTypeButtonActive: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  mealTypeEmoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  mealTypeEmojiActive: {
    // Emoji styling when active
  },
  mealTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#8E8E93',
  },
  mealTypeTextActive: {
    color: 'white',
  },
  addButton: {
    height: 56,
    backgroundColor: '#4ECDC4',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#4ECDC4',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  addButtonDisabled: {
    backgroundColor: '#C7C7CC',
    shadowOpacity: 0,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
  quickAddSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  quickAddGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAddItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  quickAddIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF5E6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  quickAddIconText: {
    fontSize: 28,
  },
  quickAddName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 8,
    textAlign: 'center',
  },
  quickAddCalories: {
    fontSize: 13,
    color: '#4ECDC4',
    fontWeight: '600',
  },
  quickAddConfirmButton: {
    height: 52,
    backgroundColor: '#34C759',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#34C759',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  quickAddConfirmText: {
    fontSize: 15,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
});

export default AddFoodScreen;



