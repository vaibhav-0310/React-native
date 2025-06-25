import { useRouter } from "expo-router";
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import coffee from "../assets/images/coffee.png";

export default function HomeScreen() {
  const router = useRouter();
  const handleSubmit=()=>{router.push('/menu');}
  return (
    <View style={styles.container}>
      <Image 
      source={coffee}
      style={{height:600,width:'100%'}}/>
      <View style={styles.dark}>
        <View style={styles.text}>
        <Text style={styles.bliss}>Falling in Love With {'\n'}Coffee in Blissfull{'\n'} Delight!</Text>
        <Text style={styles.welcome}>Welcome to our cozy coffee corner where {'\n'} every cup is a delight for you.</Text>
        <TouchableOpacity style={styles.btn} onPress={handleSubmit}>
          <Text style={styles.btnText}>Get Started</Text>
        </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  dark: {
    backgroundColor: '#000',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom:55
  },
  text: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bliss: {
    color: '#fff',
    fontSize: 40,
    textAlign: 'center', 
  },
  welcome:{
    color: '#E3E3E3',
    fontSize: 16,
    textAlign: 'center',
    marginVertical:10
  },
  btn: {
    backgroundColor: '#C67C4E',
    width: 300,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  }  
    
});
