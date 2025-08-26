import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList, DrawerItem } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons'; // You might need to install this

type RootStackParamList = {
  Home: undefined;
  Details: undefined;
  Configuration: undefined;
  Tabs: undefined;
};

type TabParamList = {
  HomeTab: undefined;
  DetailsTab: undefined;
  ConfigTab: undefined;
};

type DrawerParamList = {
  Main: undefined;
  Settings: undefined;
  Profile: undefined;
};

// Custom Drawer Content
function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerHeaderText}>My App</Text>
      </View>
      <DrawerItemList {...props} />
      <DrawerItem
        label="Close Drawer"
        onPress={() => props.navigation.closeDrawer()}
      />
    </DrawerContentScrollView>
  );
}

// Home Screen Component
function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
        <Ionicons name="menu" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Welcome to the Home Screen</Text>
      <Text style={styles.subtitle}>This demonstrates React Navigation</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Details')}
      >
        <Text style={styles.buttonText}>Go to Details</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Configuration')}
      >
        <Text style={styles.buttonText}>Go to Configuration</Text>
      </TouchableOpacity>

      <View style={styles.featureList}>
        <Text style={styles.listTitle}>Features:</Text>
        <Text style={styles.listItem}>• Easy navigation setup</Text>
        <Text style={styles.listItem}>• Native stack navigation</Text>
        <Text style={styles.listItem}>• Smooth transitions</Text>
        <Text style={styles.listItem}>• Fully customizable</Text>
      </View>
    </View>
  );
}

// Details Screen Component
function DetailsScreen({ navigation }: DetailsScreenProps) {
  const [count, setCount] = useState(0);

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
        <Ionicons name="menu" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Details Screen</Text>
      <Text style={styles.subtitle}>Here you can see more information</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Interactive Example</Text>
        <Text style={styles.cardText}>Press the button to increment the counter:</Text>
        <Text style={styles.counter}>{count}</Text>
        <TouchableOpacity
          style={[styles.button, styles.smallButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>Increment</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Navigation Options</Text>
        <TouchableOpacity
          style={[styles.button, styles.outlineButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.buttonText, styles.outlineButtonText]}>Go Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.outlineButton]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={[styles.buttonText, styles.outlineButtonText]}>Go to Top</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        React Navigation makes it easy to build native apps with JavaScript
      </Text>
    </ScrollView>
  );
}

function ConfigurationScreen({ navigation }: ConfigurationProps) {
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
        <Ionicons name="menu" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Configuration Screen</Text>
      <Text style={styles.subtitle}>Configure your app settings here</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Appearance</Text>
        <Text style={styles.cardText}>Customize how the app looks</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Notifications</Text>
        <Text style={styles.cardText}>Manage your notification preferences</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Privacy</Text>
        <Text style={styles.cardText}>Control your privacy settings</Text>
      </View>
    </ScrollView>
  );
}

// Settings Screen for Drawer
function SettingsScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
        <Ionicons name="menu" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Settings Screen</Text>
      <Text style={styles.subtitle}>Manage your app settings</Text>
    </View>
  );
}

// Profile Screen for Drawer
function ProfileScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.openDrawer()} style={styles.menuButton}>
        <Ionicons name="menu" size={24} color="black" />
      </TouchableOpacity>

      <Text style={styles.title}>Profile Screen</Text>
      <Text style={styles.subtitle}>View and edit your profile</Text>
    </View>
  );
}

// Create navigators
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();

// Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'DetailsTab') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'ConfigTab') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6a51ae',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="DetailsTab"
        component={DetailsScreen}
        options={{ title: 'Details' }}
      />
      <Tab.Screen
        name="ConfigTab"
        component={ConfigurationScreen}
        options={{ title: 'Config' }}
      />
    </Tab.Navigator>
  );
}

// Drawer Navigator
function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#6a51ae',
        drawerInactiveTintColor: 'gray',
      }}
    >
      <Drawer.Screen
        name="Main"
        component={TabNavigator}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          drawerLabel: 'Main App'
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
          drawerLabel: 'Settings'
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          drawerLabel: 'Profile'
        }}
      />
    </Drawer.Navigator>
  );
}

// Main App Component
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#6a51ae" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>React Navigation Demo</Text>
        <Text style={styles.headerSubtitle}>With Tabs and Drawer</Text>
      </View>

      <DrawerNavigator />
    </NavigationContainer>
  );
}

// Updated styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    backgroundColor: '#6a51ae',
    padding: 16,
    paddingTop: 50,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#666',
  },
  button: {
    backgroundColor: '#6a51ae',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 10,
  },
  smallButton: {
    padding: 12,
    marginVertical: 15,
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#6a51ae',
    marginVertical: 8,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  outlineButtonText: {
    color: '#6a51ae',
  },
  featureList: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#444',
  },
  listItem: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#444',
    textAlign: 'center',
  },
  cardText: {
    fontSize: 16,
    marginBottom: 15,
    color: '#555',
    textAlign: 'center',
  },
  counter: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
    color: '#6a51ae',
  },
  footer: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 30,
    marginBottom: 20,
    color: '#888',
    fontStyle: 'italic',
  },
  menuButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    zIndex: 1,
    padding: 10,
  },
  drawerHeader: {
    padding: 20,
    backgroundColor: '#6a51ae',
  },
  drawerHeaderText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});