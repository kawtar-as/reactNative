import { StyleSheet, Text, View,Image,TouchableOpacity  } from 'react-native';
import { useState } from 'react';

const image = require('../examen3/assets/images/demidov.png')
export default function App() {
  const [clic, setClic] = useState(false);       
  
  function gestion() {
    setClic(!clic);                                     // bascule vrai / faux
  }

  return (
    <View style={styles.container}>
      <Text>Cliquez sur la photo pour {clic ? "voir" : "ne pas voir"} mon nom</Text>
      <TouchableOpacity onPress={gestion}>
      <Image style = {styles.photo } source={image}></Image>
      </TouchableOpacity>
      <Text style = {styles.text }>{clic ? "Ivan Denidov, #93" : ""}</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo:{
    width: 300,
    height: 400
  },
  text:{
    color :"red"
  }

});
