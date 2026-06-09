import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, TextInput } from 'react-native';
import { NavigationContainer as NavContainer } from '@react-navigation/native';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import {
  useFonts,
  Sansita_400Regular,
  Sansita_700Bold,
} from '@expo-google-fonts/sansita';

export default function App() {
  let [fontsLoaded] = useFonts({
    Sansita_400Regular,
    Sansita_700Bold,
  });

  useEffect(() => {
    if (!fontsLoaded) return;

    if (Text.defaultProps == null) {
      Text.defaultProps = {};
    }
    if (Text.defaultProps.style == null) {
      Text.defaultProps.style = {};
    }
    Text.defaultProps.style = {
      ...Text.defaultProps.style,
      fontFamily: 'Sansita_400Regular',
    };

    if (TextInput.defaultProps == null) {
      TextInput.defaultProps = {};
    }
    if (TextInput.defaultProps.style == null) {
      TextInput.defaultProps.style = {};
    }
    TextInput.defaultProps.style = {
      ...TextInput.defaultProps.style,
      fontFamily: 'Sansita_400Regular',
    };
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return (
      <ActivityIndicator
        size="large"
        color="#ffffff"
        style={{ flex: 1, justifyContent: 'center', backgroundColor: '#000000' }}
      />
    );
  }

  return (
    <NavContainer>
      <DrawerNavigator />
    </NavContainer>
  );
}
