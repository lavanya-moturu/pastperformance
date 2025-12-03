import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Performance from './pages/Performance';
import Sectoral from './pages/Sectoral';

const Tab = createBottomTabNavigator();

export default function Navbar() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabnav,
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon
                name="home-outline"
                size={26}
                color={focused ? '#fff' : '#d0d0d0'}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Portfolio"
          component={Portfolio}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon
                name="speedometer-outline"
                size={26}
                color={focused ? '#fff' : '#d0d0d0'}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Performance"
          component={Performance}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon
                name="bar-chart-outline"
                size={26}
                color={focused ? '#fff' : '#d0d0d0'}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Sectoral"
          component={Sectoral}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon
                name="pie-chart-outline"
                size={26}
                color={focused ? '#fff' : '#d0d0d0'}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabnav: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    height: 70,
    borderRadius: 40,
    backgroundColor: '#1E2A78',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
});
