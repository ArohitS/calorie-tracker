import React, {useContext, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import CalorieContext from '../context/CalorieContext';

const ProfileScreen = () => {
  const context = useContext(CalorieContext);
  const [isGoalModalVisible, setIsGoalModalVisible] = useState(false);
  const [newGoal, setNewGoal] = useState('');
  
  if (!context) {
    return null;
  }

  const {dailyGoal, getTodayCalories, getWeeklyAverage, meals, updateDailyGoal} = context;
  
  const todayCalories = getTodayCalories();
  const weeklyAvg = getWeeklyAverage();
  
  // Calculate total days tracking
  const uniqueDates = new Set(meals.map(meal => meal.date));
  const totalDays = uniqueDates.size;

  // Calculate total meals logged
  const totalMeals = meals.length;

  // Get goal progress percentage
  const goalProgress = dailyGoal > 0 ? (todayCalories / dailyGoal) * 100 : 0;

  const handleUpdateGoal = () => {
    const goal = parseInt(newGoal, 10);
    if (isNaN(goal) || goal <= 0) {
      Alert.alert('Invalid Goal', 'Please enter a valid calorie goal');
      return;
    }
    updateDailyGoal(goal);
    setIsGoalModalVisible(false);
    setNewGoal('');
    Alert.alert('Success!', `Your daily goal has been updated to ${goal} calories`);
  };

  const userStats = [
    {label: 'Daily Goal', value: dailyGoal.toString(), unit: 'cal', icon: '🎯', color: '#4ECDC4'},
    {label: 'Today Intake', value: todayCalories.toString(), unit: 'cal', icon: '🔥', color: '#FF6B6B'},
    {label: 'Weekly Average', value: weeklyAvg.toString(), unit: 'cal', icon: '📊', color: '#FFD700'},
    {label: 'Tracking Days', value: totalDays.toString(), unit: 'days', icon: '📅', color: '#95E1D3'},
    {label: 'Total Meals', value: totalMeals.toString(), unit: 'meals', icon: '🍽️', color: '#FF6B6B'},
  ];

  const settingsItems = [
    {title: 'Change Daily Goal', icon: '🎯', action: () => setIsGoalModalVisible(true)},
    {title: 'Export Data', icon: '📤', action: () => Alert.alert('Coming Soon', 'This feature will be available soon!')},
    {title: 'App Information', icon: 'ℹ️', action: () => Alert.alert('CalPac', 'Version 1.0.0\n\nYour personal calorie tracking companion!')},
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>C</Text>
          </View>
          <View style={styles.avatarBadge}>
            <Text style={styles.avatarBadgeText}>✓</Text>
          </View>
        </View>
        <Text style={styles.name}>CalPac User</Text>
        <Text style={styles.email}>user@calpac.app</Text>
      </View>

      {/* Today's Goal Progress */}
      <View style={styles.goalCard}>
        <Text style={styles.goalCardTitle}>Today's Progress</Text>
        <View style={styles.goalCardContent}>
          <View style={styles.goalProgressCircle}>
            <Text style={styles.goalProgressText}>{Math.round(goalProgress)}%</Text>
          </View>
          <View style={styles.goalInfo}>
            <Text style={styles.goalInfoValue}>{todayCalories}</Text>
            <Text style={styles.goalInfoLabel}>of {dailyGoal} calories</Text>
            <Text style={styles.goalInfoRemaining}>
              {todayCalories < dailyGoal 
                ? `${dailyGoal - todayCalories} cal remaining` 
                : 'Goal exceeded! 🎉'}
            </Text>
          </View>
        </View>
      </View>

      {/* Statistics */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Your Statistics</Text>
        <View style={styles.statsGrid}>
          {userStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIconContainer, {backgroundColor: stat.color + '20'}]}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statUnit}>{stat.unit}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Settings */}
      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Settings</Text>
        {settingsItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.settingItem}
            onPress={item.action}>
            <View style={styles.settingLeft}>
              <Text style={styles.settingIcon}>{item.icon}</Text>
              <Text style={styles.settingTitle}>{item.title}</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Goal Modal */}
      <Modal
        visible={isGoalModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsGoalModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Update Daily Goal</Text>
            <Text style={styles.modalSubtitle}>Set your target calories per day</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Enter calorie goal"
              value={newGoal}
              onChangeText={setNewGoal}
              keyboardType="numeric"
              placeholderTextColor="#C7C7CC"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={() => {
                  setIsGoalModalVisible(false);
                  setNewGoal('');
                }}>
                <Text style={styles.modalButtonCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonSave]}
                onPress={handleUpdateGoal}>
                <Text style={styles.modalButtonSaveText}>Update</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>CalPac v1.0.0</Text>
        <Text style={styles.footerSubtext}>Track your calories, achieve your goals! 🎯</Text>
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
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4ECDC4',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: 'white',
  },
  avatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#34C759',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  avatarBadgeText: {
    fontSize: 16,
    color: 'white',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 6,
  },
  email: {
    fontSize: 15,
    color: '#8E8E93',
  },
  goalCard: {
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
  goalCardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1D1D1F',
    marginBottom: 16,
  },
  goalCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalProgressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4ECDC4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  goalProgressText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  goalInfo: {
    flex: 1,
  },
  goalInfoValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1D1D1F',
  },
  goalInfoLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  goalInfoRemaining: {
    fontSize: 13,
    color: '#4ECDC4',
    fontWeight: '600',
    marginTop: 8,
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIcon: {
    fontSize: 24,
  },
  statValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 12,
    color: '#8E8E93',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 13,
    color: '#8E8E93',
    textAlign: 'center',
  },
  settingsSection: {
    marginBottom: 24,
  },
  settingItem: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 14,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1F',
  },
  settingArrow: {
    fontSize: 24,
    color: '#8E8E93',
  },
  footer: {
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#C7C7CC',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    width: '85%',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D1D1F',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 24,
    textAlign: 'center',
  },
  modalInput: {
    height: 56,
    borderWidth: 2,
    borderColor: '#E5E5EA',
    borderRadius: 14,
    paddingHorizontal: 18,
    fontSize: 16,
    color: '#1D1D1F',
    backgroundColor: '#F9F9F9',
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalButtonCancel: {
    backgroundColor: '#F0F0F0',
  },
  modalButtonSave: {
    backgroundColor: '#4ECDC4',
  },
  modalButtonCancelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8E8E93',
  },
  modalButtonSaveText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
});

export default ProfileScreen;



