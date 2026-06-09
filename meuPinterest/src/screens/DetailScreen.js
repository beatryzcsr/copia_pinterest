import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ProductDetailScreen = ({ route }) => {
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
        <View style={styles.imageContainer}>
          <Image source={product.image} style={styles.productImage} />
        </View>
        
         <View style={styles.icons}>
        <Ionicons name="heart-outline" size={25} color="white" />
        <Ionicons name="chatbubble-outline" size={25} color="white" />
        </View>
       
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productDescription}>{product.description}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  imageContainer: {
    margin: 15,
    marginTop: 2,
    width: '90%',
    height: 430,
    alignSelf: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    resizeMode:'contain'
  },
  productName: {
    margin:10,
    fontSize: 20,
    color: '#ffffff',
    marginBottom: 10,
  },
  productDescription: {
    margin:10,
    marginTop:0,
    color: '#d3cece',
    textAlign: 'justify',
  },

  icons: {
     marginLeft: 12,
     gap:10,
    display:'flex',
    flexDirection:'row'
  },
});

export default ProductDetailScreen;
