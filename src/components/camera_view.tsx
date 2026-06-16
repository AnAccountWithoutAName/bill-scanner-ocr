import {CameraView, CameraType, useCameraPermissions} from 'expo-camera'
import { Scan } from 'lucide-react-native'
import { useState , useRef } from 'react'
import { View, Text , StyleSheet, Pressable, Image} from 'react-native'
import React from 'react'

type cameraProps = {
  cameraRef: React.RefObject<CameraView|null>
}

const camera_view = ({cameraRef}: cameraProps) => {
  const [permission, requestPermission] = useCameraPermissions()
  const [uri, setUri] = useState<string|null>(null)


  if (!permission) {
    return <View />
  }



  const renderCamera = () => (
  
    
      <CameraView style={styles.camera} facing='back' ref={cameraRef} />

  
    
  )



  

  return (
    renderCamera()
  )
}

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

export default camera_view
