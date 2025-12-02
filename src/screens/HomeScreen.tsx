import React, {useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import CalorieContext, {Meal} from '../context/CalorieContext';

const {width} = Dimensions.get('window');

const HomeScreen = () => {
  const context = useContext(CalorieContext);
  
  if (!context) {
    return null;
  }

  const {dailyGoal, getTodayMeals, getTodayCalories, meals} = context;
  const consumedCalories = getTodayCalories();
  const remainingCalories = dailyGoal - consumedCalories;
  const progress = Math.min((consumedCalories / dailyGoal) * 100, 100);
  const todayMeals = getTodayMeals();

  // Group meals by type for better visualization
  const mealGroups = todayMeals.reduce((acc, meal) => {
    if (!acc[meal.mealType]) {
      acc[meal.mealType] = {total: 0, count: 0};
    }
    acc[meal.mealType].total += meal.calories;
    acc[meal.mealType].count += 1;
    return acc;
  }, {} as Record<string, {total: number; count: number}>);

  // Get weekly data for chart
  const getWeeklyData = () => {
    const weekData = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const dayMeals = meals.filter(meal => meal.date === dateStr);
      const dayCalories = dayMeals.reduce((sum, meal) => sum + meal.calories, 0);
      weekData.push({
        day: date.toLocaleDateString('en-US', {weekday: 'short'}),
        calories: dayCalories,
      });
    }
    return weekData;
  };

  const weeklyData = getWeeklyData();
  const maxCalories = Math.max(...weeklyData.map(d => d.calories), 100);

  const handleDeleteMeal = (mealId: string) => {
    context.deleteMeal(mealId);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hi there! 👋</Text>
          <Text style={styles.title}>Let's track your calories</Text>
        </View>
      </View>

      {/* Main Calorie Card */}
      <View style={styles.mainCard}>
        <Text style={styles.mainCardTitle}>Today's Calories</Text>
        <Text style={styles.mainCardDate}>{new Date().toDateString()}</Text>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, {width: `${progress}%`}]}
            />
          </View>
          <Text style={styles.progressText}>
            {consumedCalories} / {dailyGoal} cal
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, {backgroundColor: '#FF6B6B'}]}>
              <Text style={styles.statIconText}>🔥</Text>
            </View>
            <Text style={styles.statValue}>{consumedCalories}</Text>
            <Text style={styles.statLabel}>Eaten</Text>
          </View>
          <View style={styles.statItem}>
            <View style={[styles.statIcon, {backgroundColor: '#4ECDC4'}]}>
              <Text style={styles.statIconText}>🎯</Text>
            </View>
            <Text
              style={[
                styles.statValue,
                {color: remainingCalories >= 0 ? '#34C759' : '#FF3B30'},
              ]}>
              {remainingCalories}
            </Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </View>
        </View>
      </View>

      {/* Meal Breakdown */}
      {Object.keys(mealGroups).length > 0 && (
        <View style={styles.mealBreakdownSection}>
          <Text style={styles.sectionTitle}>Today's Breakdown</Text>
          <View style={styles.mealBreakdown}>
            {Object.entries(mealGroups).map(([type, data]) => (
              <View key={type} style={styles.mealBreakdownItem}>
                <Text style={styles.mealBreakdownType}>{type}</Text>
                <Text style={styles.mealBreakdownValue}>
                  {data.total} cal
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Weekly Chart */}
      <View style={styles.chartSection}>
        <Text style={styles.sectionTitle}>Weekly Overview</Text>
        <View style={styles.chart}>
          {weeklyData.map((data, index) => (
            <View key={index} style={styles.chartBar}>
              <View
                style={[
                  styles.chartBarFill,
                  {
                    height: `${Math.max((data.calories / maxCalories) * 100, 5)}%`,
                  },
                ]}
              />
              <Text style={styles.chartDay}>{data.day}</Text>
              <Text style={styles.chartValue}>
                {data.calories > 0 ? data.calories : ''}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Today's Meals */}
      <View style={styles.mealsSection}>
        <Text style={styles.sectionTitle}>Today's Meals</Text>
        {todayMeals.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>🍽️</Text>
            <Text style={styles.emptyStateText}>No meals logged yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Tap "Add Food" to start tracking
            </Text>
          </View>
        ) : (
          todayMeals.map((meal) => (
            <TouchableOpacity 
              key={meal.id} 
              style={styles.mealCard}
              onLongPress={() => handleDeleteMeal(meal.id)}>
              <View style={styles.mealLeft}>
                <View
                  style={[
                    styles.mealIcon,
                    {
                      backgroundColor:
                        meal.mealType === 'Breakfast'
                          ? '#FFD700'
                          : meal.mealType === 'Lunch'
                          ? '#FF6B6B'
                          : meal.mealType === 'Dinner'
                          ? '#4ECDC4'
                          : '#95E1D3',
                    },
                  ]}>
                  <Text style={styles.mealIconText}>
                    {meal.mealType === 'Breakfast'
                      ? '🌅'
                      : meal.mealType === 'Lunch'
                      ? '🌞'
                      : meal.mealType === 'Dinner'
                      ? '🌙'
                      : '🍿'}
                  </Text>
                </View>
                <View style={styles.mealInfo}>
                  <Text style={styles.mealName}>{meal.name}</Text>
                  <View style={styles.mealDetails}>
                    <Text style={styles.mealType}>{meal.mealType}</Text>
                    <Text style={styles.mealDivider}>•</Text>
                    <Text style={styles.mealTime}>{meal.time}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.mealCalories}>{meal.calories} cal</Text>
            </TouchableOpacity>
          ))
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D1D1F',
  },
  mainCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  mainCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  mainCardDate: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 20,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressBar: {
    height: 16,
    backgroundColor: '#E5E5EA',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
  },
  progressText: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1D1D1F',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIconText: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#8E8E93',
  },
  mealBreakdownSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 16,
  },
  mealBreakdown: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
  },
  mealBreakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  mealBreakdownType: {
    fontSize: 15,
    color: '#8E8E93',
  },
  mealBreakdownValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
  },
  chartSection: {
    marginBottom: 24,
  },
  chart: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 180,
    justifyContent: 'space-between',
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  chartBarFill: {
    width: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    marginBottom: 8,
    minHeight: 4,
  },
  chartDay: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 4,
  },
  chartValue: {
    fontSize: 10,
    color: '#1D1D1F',
    fontWeight: '600',
    marginTop: 2,
  },
  mealsSection: {
    marginTop: 8,
  },
  mealCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  mealLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mealIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mealIconText: {
    fontSize: 20,
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 4,
  },
  mealDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mealType: {
    fontSize: 12,
    color: '#8E8E93',
  },
  mealDivider: {
    fontSize: 12,
    color: '#C7C7CC',
    marginHorizontal: 6,
  },
  mealTime: {
    fontSize: 12,
    color: '#8E8E93',
  },
  mealCalories: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  emptyState: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#C7C7CC',
    textAlign: 'center',
  },
});

export default HomeScreen;



