import {
  Button,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useState } from 'react';
import { liste } from './assets/libs/donnees.js';

function Galerie() {
  const [index, setIndex] = useState(0)

  function gestion() {
   
    if(index === liste.length-1){
      setIndex(0)
    }else{
       setIndex(index+1)
    }
  } 
  
  function previous() {
   
    if(index === 0){
      setIndex(liste.length-1)
    }else{
       setIndex(index-1)
    }
  } 
  let oeuvre = liste[index];
  const image = { uri: oeuvre.url };
  return (
   
    <View style={styles.main}>
      <View style={styles.main2}>
        <View style={styles.button}>
           <Button  onPress={gestion} title="suivant"/>
        </View>
        <View style={styles.button}>
          <Button onPress={previous}  title="precedent"/>
        </View>
       
        
      </View>
      
      <Text>
        {oeuvre.name + " de " +oeuvre.artist}
      </Text>
      <Text>  
        ({index + 1} de {liste.length})
      </Text>
      <Image style={styles.image}
        source={image} 
        
      />
    
    </View>
  );
}


const styles = StyleSheet.create(
  {
    image : {
      width:160,
      height:160,
    },

    main : {
      alignItems:'center',
      marginTop:20,
      justifyContent: "center",
      flex:1,
    },
    main2:{
      
      flexDirection:"row",
     

    }
    ,
    button:{
      
      margin:10
     

    }
  }
)
export default Galerie;

