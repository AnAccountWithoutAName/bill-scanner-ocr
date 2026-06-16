import { StyleSheet, Text, View, Pressable } from 'react-native'
import { CameraView } from 'expo-camera'
import { Scan } from 'lucide-react-native'
import { useRouter } from 'expo-router'
import React from 'react'
import { useUri } from '@/app/_layout'
type shutterProps = {
    cameraRef: React.RefObject<CameraView|null>,

}

const shutter_bar = ({cameraRef} : shutterProps) => {
    const route = useRouter()

    const { uri, setUri } = useUri()

    const takePicture = async () => {
    if(cameraRef.current){
        const picture = await cameraRef.current.takePictureAsync()
    

        if(picture?.uri){
            setUri(picture.uri)
            route.push({
            pathname: "/preview"
            });
            
        }
    }

    
    }
  return (
      <View style={styles.bottomBar}>
        <Pressable style={styles.button} onPress={takePicture} ><Scan style={styles.icon} /></Pressable>
      </View>
  )
}

export default shutter_bar

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display:'flex',
    flexDirection:'column'
  },
  camera: {
    flex: 8,
    width: '100%',


  },
  bottomBar:{
    flex:2,
    width:'100%',
    backgroundColor:'black',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'


  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',   
    width: 64,
    height: 64,
    backgroundColor: '#e484a4',
    borderRadius: 32,
    
    // position: 'absolute',
    // bottom: 24,
    // left: '50%',
    // marginLeft: -32, 
    
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
},
    icon: {
        width: 36,
        height: 36,

    }
})