import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { products } from '../data/products';

const HomeScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.productContainer} onPress={() => navigation.navigate('Detail', { product: item })}>
      <Image source={item.image} style={styles.productImage} />
      <Text style={styles.productName}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  productContainer: {
    flex: 1,
    backgroundColor: '#000000',
    elevation: 2,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  productImage: {
    marginTop:15,
    borderRadius: 30,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 15,
    color: '#ffffff',
    borderRightWidth: 130,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
