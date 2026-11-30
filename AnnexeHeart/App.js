import { use, useState } from 'react';
import { StyleSheet, Text, Image, View } from 'react-native';
import { TouchableOpacity } from 'react-native';


export default function App() {
  const [state, setState] = useState(false);
 
  const gestion =()=>{
    setState(!state)
  }
  const styleCouleur =  state ?styles.imgDisliked : styles.imgliked
  const text =  state ? "j'aime pas ": "j'aime"
  return (
    <View style={styles.container}>
       <TouchableOpacity onPress={gestion}>
      <Image style = {styleCouleur} source={ require("../AnnexeHeart/assets/heart.png")}></Image>
      
      </TouchableOpacity>
      <Text>{text}</Text>
        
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
  imgDisliked:{
    tintColor :"grey",
  },
   imgliked:{
    tintColor :"red",
  }

});
