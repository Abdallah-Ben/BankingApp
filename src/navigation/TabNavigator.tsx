import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Feather';
import HomeScreen from '../screens/HomeScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import TransfersScreen from '../screens/TransfersScreen';
import RewardsScreen from '../screens/RewardsScreen';
import AppsScreen from '../screens/AppsScreen';

const Tab = createBottomTabNavigator();

type BrandIconProps = {
  color: string;
};

const BrandIcon = ({ color }: BrandIconProps) => (
  <View style={styles.brandIcon}>
    <Text style={[styles.brandText, { color }]}>R</Text>
  </View>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#2F80ED',
        tabBarInactiveTintColor: '#B0B7C3',
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: 'Home',
          tabBarIcon: ({ color }) => <BrandIcon color={color} />,
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={AnalyticsScreen}
        options={{
          title: 'Analytics',
          tabBarIcon: ({ color }) => (
            <Icon name="bar-chart-2" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Transfers"
        component={TransfersScreen}
        options={{
          title: 'Transfers',
          tabBarIcon: ({ color }) => (
            <Icon name="repeat" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Rewards"
        component={RewardsScreen}
        options={{
          title: 'Rewards',
          tabBarIcon: ({ color }) => <Icon name="gift" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Apps"
        component={AppsScreen}
        options={{
          title: 'Apps',
          tabBarIcon: ({ color }) => <Icon name="grid" size={22} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#EEF1F6',
    borderTopWidth: 1,
    height: 64,
    paddingTop: 8,
    paddingBottom: 10,
  },
  brandIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 24,
    fontWeight: '700',
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
});

export default TabNavigator;
