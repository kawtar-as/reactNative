import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
export default function Playlist() {
  const tab = [];
  for (let i = 0; i<2; i++){
    tab[i] = (<View key={i} style={styles.ligne}><Chanson></Chanson></View>)
  }




  return (
    <SafeAreaView style={styles.content}>
     {tab}
    </SafeAreaView>
  );
}
function Chanson(){
  const nom = "l autre hemisphere"
  return(
    <SafeAreaView>
      <Text style ={[ styles.conteneur,styles.texte]}>{nom}</Text>
    </SafeAreaView>
  )



}
const styles = StyleSheet.create({
  texte:{
    fontSize : 20,
    fontStyle:'italic'
  },
  conteneur: {
    backgroundColor: "pink",
     margin: 10, //il s'agit de 2dp
    borderRadius: 7
  },
  ligne:{
    flexDirection: 'row',
    justifyContent : 'space-between',

  },
   content : {
    padding : 2
  }
});
