import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

const son =require('../Annexe3/assets/sound.png');
const play =require('../Annexe3/assets/play.png');
const full = require('../Annexe3/assets/full-screen.png');
const video = require('../Annexe3/assets/video.jpg');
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
     <Image style={styles.vid} source ={video}></Image>
     <View style={styles.container2}>
      <Image  style={styles.container3} source ={son}></Image>
     <Image  style={styles.container3} source ={play}></Image>
     <Image  style={styles.container3} source ={full}></Image>
      

     </View>
    </View>
  )

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    width:'100%'
    
  },
  vid:{
    width :"100%",
    height: 200,
    resizeMode: "cover"

  },
  container2 :{
    backgroundColor :"black",
    padding: 15,
    flexDirection  : 'row',
    justifyContent: 'space-between',
    height: 50
   
   
  },
   container3 :{
    width: 22,
    height:22,
    resizeMode: 'cover',
 
  },
  
});
