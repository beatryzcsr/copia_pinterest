import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeStackNavigator from './StackNavigator';
import SearchsScreen from '../screens/SearchScreen';
import UpdateScreen from '../screens/UpdateScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const MenuButton = ({ navigation }) => (
  <TouchableOpacity onPress={() => navigation.getParent()?.toggleDrawer()} style={{ marginLeft: 16 }}>
    <Ionicons name="menu" size={28} color="#ffffff" />
  </TouchableOpacity>
);

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Início') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Buscar') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Update') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarStyle: { backgroundColor: '#000000', borderTopWidth: 0 },
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#999999',
        headerStyle: {
          backgroundColor: '#000000',
          borderBottomWidth: 0,
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontFamily: 'Sansita_700Bold',
        },
      })}
    >
      <Tab.Screen name="Início" component={HomeStackNavigator} options={{ headerShown: false }} />
      <Tab.Screen
        name="Buscar"
        component={SearchsScreen}
        options={({ navigation }) => ({
          headerTitle: '',
          headerLeft: () => <MenuButton navigation={navigation} />,
        })}
      />
      <Tab.Screen
        name="Update"
        component={UpdateScreen}
        options={({ navigation }) => ({
          headerTitle: '',
          headerLeft: () => <MenuButton navigation={navigation} />,
        })}
      />
      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={({ navigation }) => ({
          headerTitle: '',
          headerLeft: () => <MenuButton navigation={navigation} />,
        })}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
