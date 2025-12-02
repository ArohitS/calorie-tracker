import React, {createContext, useState, useEffect, ReactNode} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Meal {
  id: string;
  name: string;
  calories: number;
  mealType: string;
  date: string;
  time: string;
}

export interface DailyCalorieGoal {
  goal: number;
}

interface CalorieContextType {
  meals: Meal[];
  dailyGoal: number;
  addMeal: (meal: Omit<Meal, 'id' | 'date' | 'time'>) => void;
  deleteMeal: (mealId: string) => void;
  updateDailyGoal: (goal: number) => void;
  getTodayMeals: () => Meal[];
  getTodayCalories: () => number;
  getWeeklyAverage: () => number;
}

export const CalorieContext = createContext<CalorieContextType | undefined>(
  undefined,
);

interface CalorieProviderProps {
  children: ReactNode;
}

export const CalorieProvider: React.FC<CalorieProviderProps> = ({children}) => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [dailyGoal, setDailyGoal] = useState<number>(2000);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const storedMeals = await AsyncStorage.getItem('meals');
      const storedGoal = await AsyncStorage.getItem('dailyGoal');
      
      if (storedMeals) {
        setMeals(JSON.parse(storedMeals));
      }
      if (storedGoal) {
        setDailyGoal(parseInt(storedGoal, 10));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const saveMeals = async (updatedMeals: Meal[]) => {
    try {
      await AsyncStorage.setItem('meals', JSON.stringify(updatedMeals));
      setMeals(updatedMeals);
    } catch (error) {
      console.error('Error saving meals:', error);
    }
  };

  const saveGoal = async (goal: number) => {
    try {
      await AsyncStorage.setItem('dailyGoal', goal.toString());
      setDailyGoal(goal);
    } catch (error) {
      console.error('Error saving goal:', error);
    }
  };

  const addMeal = (meal: Omit<Meal, 'id' | 'date' | 'time'>) => {
    const newMeal: Meal = {
      ...meal,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
    };
    saveMeals([...meals, newMeal]);
  };

  const deleteMeal = (mealId: string) => {
    const updatedMeals = meals.filter(meal => meal.id !== mealId);
    saveMeals(updatedMeals);
  };

  const updateDailyGoal = (goal: number) => {
    saveGoal(goal);
  };

  const getTodayMeals = (): Meal[] => {
    const today = new Date().toISOString().split('T')[0];
    return meals.filter(meal => meal.date === today);
  };

  const getTodayCalories = (): number => {
    return getTodayMeals().reduce((total, meal) => total + meal.calories, 0);
  };

  const getWeeklyAverage = (): number => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    const weeklyMeals = meals.filter(meal => {
      const mealDate = new Date(meal.date);
      return mealDate >= oneWeekAgo;
    });

    if (weeklyMeals.length === 0) return 0;

    const totalCalories = weeklyMeals.reduce(
      (total, meal) => total + meal.calories,
      0,
    );
    return Math.round(totalCalories / 7);
  };

  const value: CalorieContextType = {
    meals,
    dailyGoal,
    addMeal,
    deleteMeal,
    updateDailyGoal,
    getTodayMeals,
    getTodayCalories,
    getWeeklyAverage,
  };

  return (
    <CalorieContext.Provider value={value}>{children}</CalorieContext.Provider>
  );
};

export default CalorieContext;


