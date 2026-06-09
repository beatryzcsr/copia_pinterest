import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import { categories } from '../data/categories';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const Drawer = createDrawerNavigator();

const routeMap = {
  Home: 'Início',
  Buscar: 'Buscar',
  Updates: 'Update',
  Perfil: 'Perfil',
};

const CustomDrawerContent = (props) => {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Menu</Text>
      </View>
      <FlatList
        style={{ backgroundColor: 'black' }}
        data={categories}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => {
              const screenName = routeMap[item.name] || 'Início';
              props.navigation.navigate('HomeTabs', { screen: screenName });
              props.navigation.closeDrawer();
            }}
          >
            <Text style={styles.itemText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#000000', elevation: 0, shadowOpacity: 0, borderBottomWidth: 0 },
        headerTintColor: '#ffffff',
        drawerStyle: { backgroundColor: '#000000' },
      }}
      drawerContent={props => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="HomeTabs" component={TabNavigator} options={{ headerShown: false }} />
    </Drawer.Navigator>
  );
};


const styles = StyleSheet.create({
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        backgroundColor: '#000000',
        color:'#ffffff',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#ffffff',
        marginHorizontal: 20,
    },
    item: {
        padding: 15,
        backgroundColor: '#000000',
        
    },
    
    itemText: {
        fontSize: 16,
        color: '#ffffff'
    },

})

export default DrawerNavigator;
