import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { topics } from '../data/topics';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const UpdateScreen = () => {
  const renderTopic = ({ item }) => (
    <View style={styles.all}>
      <Image source={item.image} style={styles.img} />

      <View style={styles.text}>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.textEnd}>
        <Text style={styles.time}>{item.time}</Text>
        <FontAwesome6 name="clock" size={10} color="white" />
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Updates</Text>
      </View>
      <Text style={styles.subtitle}>News</Text>
      <FlatList
        data={topics}
        renderItem={renderTopic}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  title: {
    color:'white',
    padding:5,
    fontSize:17,
    borderBottomWidth: 2, 
    borderBottomColor: '#ffffff', 
    alignSelf: 'flex-start',
    marginLeft:155,
   fontWeight: 'bold',
  },

   subtitle: {
    color:'white',
    padding:10,
    fontWeight: 'bold',
},

  img: {
    width: 60,
    height: 70,
    borderRadius: 10,
},

all: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 30,
    },

textEnd: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginLeft:250,
},

description: {
    color:'white',
    fontSize: 14,
},

time: {
    color:'white',
    fontSize: 14,
    margin:4,
},

text: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
    flexDirection: 'column',
},

});

export default UpdateScreen;
