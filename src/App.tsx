import React from 'react';
import {Text} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import AddFoodScreen from './screens/AddFoodScreen';
import ProfileScreen from './screens/ProfileScreen';
import {CalorieProvider} from './context/CalorieContext';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <CalorieProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              tabBarActiveTintColor: '#4ECDC4',
              tabBarInactiveTintColor: '#8E8E93',
              tabBarStyle: {
                height: 80,
                paddingBottom: 25,
                paddingTop: 10,
                backgroundColor: 'white',
                borderTopWidth: 0,
                shadowColor: '#000',
                shadowOffset: {width: 0, height: -2},
                shadowOpacity: 0.1,
                shadowRadius: 8,
                elevation: 10,
              },
              tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: '600',
              },
              headerStyle: {
                backgroundColor: '#F8F9FA',
                borderBottomWidth: 0,
                shadowColor: '#000',
                shadowOffset: {width: 0, height: 2},
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 3,
              },
              headerTitleStyle: {
                fontWeight: 'bold',
                fontSize: 22,
                color: '#1D1D1F',
              },
              headerTitleAlign: 'left',
            }}>
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                tabBarLabel: 'Home',
                tabBarIcon: ({color, size}) => (
                  <Text style={{fontSize: size + 2}}>🏠</Text>
                ),
                headerShown: false,
              }}
            />
            <Tab.Screen
              name="Add Food"
              component={AddFoodScreen}
              options={{
                tabBarLabel: 'Add Food',
                tabBarIcon: ({color, size}) => (
                  <Text style={{fontSize: size + 2}}>➕</Text>
                ),
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                tabBarLabel: 'Profile',
                tabBarIcon: ({color, size}) => (
                  <Text style={{fontSize: size + 2}}>👤</Text>
                ),
                headerShown: false,
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </CalorieProvider>
  );
};

export default App;



