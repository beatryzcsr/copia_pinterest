import { useState } from "react";
import { Ionicons } from '@expo/vector-icons';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Image,
  ScrollView,
  ImageBackground,
} from "react-native";
import SearchBar from '../components/bar';

export default function SearchScreen() {
  
  return (
    <ScrollView>
        <View style={styles.all}>
         <View style={styles.top}>
          <ImageBackground source={require('../../assets/diySearch.png')}  style={styles.background} />
         
         <Text style= {styles.text}>Tutoriais criativos</Text>
          <Text style={styles.subtitle}>Projetos DIY para leitores</Text>

         <SearchBar />
         </View> 
       
      

      <View style= {styles.bottom}>
        <View style= {styles.faixa}>
          <Text style= {styles.text2}>Designs</Text>
          <Text style= {styles.subtitle2}>Crochê</Text>
          </View>

           <Image source={require('../../assets/croche.png')}  style={styles.foto} />

            <Text style= {styles.text3}>Populares do Pinterest</Text>
      </View>


      </View>
    </ScrollView>
  );
}
   

const styles = StyleSheet.create({
   background: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
   },

    text: {
    alignSelf: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: -170,
  },

  subtitle:{
     alignSelf: 'center',
    fontSize: 15,
    color: '#fff',
  },

  busca: {
   backgroundColor: '#262626',
   color:'white',
   borderRadius: 20,
   padding: 10,
   width: '85%',
   alignSelf: 'center',
   marginTop:-140,
    flexDirection: 'row',
    gap:5,
  },

  TextInput: {
   color: '#b1b1b1',
   fontWeight: 'bold',
  },

  bottom:{
    backgroundColor: '#000000',
     marginTop:220,
     height: 248,
  },

  foto: {
    borderRadius:20,
    width: '100%',
    height: 150,
   marginLeft: 6,
   marginTop:10,
  },

  text2:{
    fontSize: 13,
    color: '#fff',
    marginTop:25,
    marginLeft:10,
  },

   subtitle2:{
      marginLeft:10,
    fontSize: 15,
    color: '#fff',
     fontWeight: 'bold',
  },

  text3: {
    fontSize: 13,
    color: '#fff',
    marginLeft:14,
  },
   },
);