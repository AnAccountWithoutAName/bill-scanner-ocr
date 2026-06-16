import { View, Text, StyleSheet, Pressable } from 'react-native'
import { Camera }  from 'lucide-react-native'
import { Link } from 'expo-router'
import React from 'react'

const floating_camera = () => {
  return (
    <Link href='/camera' asChild>
    <Pressable style={styles.button}>
        <Camera style={styles.camera} />
    </Pressable>
    </Link>
  )
}

const styles = StyleSheet.create({
    camera: {
        width: 22,
        height: 22,

    },

button: {
    justifyContent: 'center',
    alignItems: 'center',   
    width: 56,
    height: 56,
    backgroundColor: '#e484a4',
    borderRadius: 32,
    
    position: 'absolute',
    bottom: 10,
    left: '50%',
    marginLeft: -32, 
    
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
}

})

export default floating_camera