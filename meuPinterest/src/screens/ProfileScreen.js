import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import SearchBar from '../components/bar';
import { Ionicons } from '@expo/vector-icons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <SearchBar />

      <View style={styles.top}>
        <Image source={require('../../assets/profile.jpg')} style={{ width: 100, height: 100, borderRadius: 50 }} />
        <Text style={styles.title}> UserName</Text>/
        <Text style={styles.subtitle}> biacarolkkkk</Text>/
      </View>
     
      <View style={styles.bottom}>
        <Text style={styles.text}>  Ideias não organizadas</Text>

        <View style={styles.btn}>
          <Text style={styles.btnText}> Organizar</Text>
        </View>

        <View style={styles.imgs}>

          <View style={styles.img1}>
          <Image source={require('../../assets/img1.jpg')} style={{ width: 150, height: 100, borderRadius: 10 }} />
          <MaterialIcons name="more-horiz" size={17} color="white" /> </View>

          <View style={styles.img1}>
          <Image source={require('../../assets/img2.jpeg')} style={{ width: 100, height: 100, borderRadius: 10 }} />
          <MaterialIcons name="more-horiz" size={17} color="white" /> 
          </View>
          
           <View style={styles.img1}>
          <Image source={require('../../assets/img3.jpeg')} style={{ width: 100, height: 100, borderRadius: 10 }} />
          <MaterialIcons name="more-horiz" size={17} color="white" />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    paddingTop:30,
  },

   top: {
    marginTop: 20,
    alignItems:'center',
  },

   title: {
   color:'white',
   fontSize:23,
  },

   subtitle: {
   color:'grey',
   fontSize:14,
  },

   bottom: {
   flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding:10,
    alignItems: 'center',
  },

   text: {
   color:'white',
   fontSize:13,
   marginTop:20,
  },

    btn: {
    backgroundColor: '#9c9999',
    borderRadius: 10,
    padding:5,
  },
  imgs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 13,
    gap: 5,
  },
});

export default ProfileScreen;
