import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'


type uriProp = {
    uri: string,
}

const renderPicture = ({uri}: uriProp) => {
  
    


  return (
    <View style={styles.container}>
      <Image source={{uri}} style={styles.camera}></Image>
    </View>
  )
}

export default renderPicture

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