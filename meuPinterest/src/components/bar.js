import { useState } from "react";
import { Ionicons } from '@expo/vector-icons';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
} from "react-native";

export default function SearchBar() {
    return(
    <View style={styles.busca}>
    <Ionicons name="search" size={20} color="white" />
    <TextInput style={styles.TextInput} placeholder="Buscar" />
    </View>
)}

const styles = StyleSheet.create({
    busca: {
        backgroundColor: '#262626',
        color: 'white',
        borderRadius: 20,
        padding: 10,
        width: '85%',
        alignSelf: 'center',
        marginTop: -140,
        flexDirection: 'row',
        gap: 5,
    },

    TextInput: {
        color: '#b1b1b1',
        fontWeight: 'bold',
    },
},
);

