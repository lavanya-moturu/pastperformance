import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Screens
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Performance from './pages/Performance';
import Sectoral from './pages/Sectoral';

const Tab = createBottomTabNavigator();

export default function Navbar2() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
        }}
        tabBar={(props) => <SimpleTabBar {...props} />}
      >
        <Tab.Screen name="Home" component={Home} />
        <Tab.Screen name="Portfolio" component={Portfolio} />
        <Tab.Screen name="Performance" component={Performance} />
        <Tab.Screen name="Sectoral" component={Sectoral} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// ---------- CUSTOM TAB BAR (TYPE SAFE) ----------
function SimpleTabBar({ state, navigation }: BottomTabBarProps) {
  const icons: Record<string, string> = {
    Home: 'home',
    Portfolio: 'speedometer',
    Performance: 'bar-chart',
    Sectoral: 'pie-chart',
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.backLayer} />

      <View style={styles.navBar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const icon = icons[route.name];

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={styles.tabButton}
            >
              {focused ? (
                <View style={styles.selectedTab}>
                  <Ionicons name={icon} size={26} color="#1E2A78" />
                  <Text style={styles.selectedText}>{route.name}</Text>
                </View>
              ) : (
                <View style={styles.iconCircle}>
                  <Ionicons name={icon} size={24} color="#1E2A78" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ---------- STYLES ----------
const styles = StyleSheet.create({
  mainContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#7885d6ff',
  },

  backLayer: {
    position: 'absolute',
    bottom: 0,
    width: '80%',
    height: 90,
    backgroundColor: 'transparent',
    borderRadius: 30,
  },

  navBar: {
    flexDirection: 'row',
    width: '95%',
    backgroundColor: '#1E2A78',
    borderRadius: 50,
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 70,
  },

  tabButton: {
    alignItems: 'center',
  },

  selectedTab: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 40,
    alignItems: 'center',
  },

  selectedText: {
    marginLeft: 6,
    color: '#1E2A78',
    fontWeight: '600',
  },

  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 35,
    backgroundColor: '#DFE8FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export {};
