import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { CameraView } from 'expo-camera'
import Camera_view from '@/components/camera_view'
import Shutter_bar from '@/components/shutter_bar'
import {useState, useRef} from 'react'
export default function CameraPage() {
  const cameraRef = useRef<CameraView>(null)
  return (
    <View style={styles.container}>
      <Camera_view cameraRef={cameraRef}/>
      <Shutter_bar cameraRef={cameraRef} /> 
    </View>
  )
}

const styles = StyleSheet.create({  container: {
    flex: 1,
    display:'flex',
    flexDirection:'column'
  }})