import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <LecteurVideo></LecteurVideo>
    </View>
  );
}
function LecteurVideo(){

  return (
    <View>
     <Image source ={require('../Annexe3/assets/video.jpg')}></Image>
     <View style={styles.container2}>
      <Image  style={styles.container3} source ={require('../Annexe3/assets/sound.png')}></Image>
     <Image  style={styles.container3} source ={require('../Annexe3/assets/play.png')}></Image>
     <Image  style={styles.container3} source ={require('../Annexe3/assets/full-screen.png')}></Image>
      

     </View>
    </View>
  )

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width:'100%'
    
  },
  container2 :{
    backgroundColor :"black",
    padding: 15,
    flexDirection  : 'row',
    justifyContent: 'space-between',
   
  },
   container3 :{
    width :22,
    height: 22,

 
  }
});
