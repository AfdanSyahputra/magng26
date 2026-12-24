import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GDS_COLORS } from './src/theme/colors';

// Import layar
import SplashScreen from './src/screens/SplashScreen';
import HomeScreen from './src/screens/HomeScreen';
import ServicesScreen from './src/screens/ServicesScreen';
import ChatScreen from './src/screens/ChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import TeamScreen from './src/screens/TeamScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function TabIcon({
  focused,
  activeName,
  inactiveName,
  color,
  size,
}: {
  focused: boolean;
  activeName: React.ComponentProps<typeof Ionicons>['name'];
  inactiveName: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  size: number;
}) {
  return (
    <View style={[styles.iconPill, focused && styles.iconPillActive]}>
      <Ionicons
        name={focused ? activeName : inactiveName}
        size={size - 3}
        color={focused ? GDS_COLORS.blueSoft : color}
      />
    </View>
  );
}

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: GDS_COLORS.blueSoft,
          tabBarInactiveTintColor: GDS_COLORS.textDim,
          tabBarStyle: {
            backgroundColor: GDS_COLORS.tabBarBg,
            borderTopColor: GDS_COLORS.border,
            borderTopWidth: 1,
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            elevation: 24,
            shadowColor: '#000',
            shadowOpacity: 0.45,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: -6 },
            height: 70 + insets.bottom,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
            paddingTop: 10,
            paddingHorizontal: 6,
          },
          tabBarItemStyle: {
            paddingVertical: 2,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '600',
            marginTop: 2,
            letterSpacing: 0.2,
          },
        }}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} activeName="home" inactiveName="home-outline" color={color} size={size} />
            ),
          }}
        />
        
        <Tab.Screen 
          name="Paket" 
          component={ServicesScreen} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} activeName="wifi" inactiveName="wifi-outline" color={color} size={size} />
            ),
          }}
        />

        <Tab.Screen 
          name="Tim Kami" 
          component={TeamScreen} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} activeName="people" inactiveName="people-outline" color={color} size={size} />
            ),
          }}
        />

        <Tab.Screen 
          name="Bantuan" 
          component={ChatScreen} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} activeName="headset" inactiveName="headset-outline" color={color} size={size} />
            ),
          }}
        />

        <Tab.Screen 
          name="Settings" 
          component={SettingsScreen} 
          options={{
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} activeName="settings" inactiveName="settings-outline" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: GDS_COLORS.bg,
  },
  iconPill: {
    width: 44,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconPillActive: {
    backgroundColor: GDS_COLORS.blueTint,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.28)',
  },
});