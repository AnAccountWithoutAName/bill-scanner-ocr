import { StyleSheet, Text, View, Image } from 'react-native'
import { useLocalSearchParams } from 'expo-router'
import React from 'react'
import { CameraView } from 'expo-camera'
import Camera_view from '@/components/camera_view'
import Shutter_bar from '@/components/shutter_bar'
import {useState, useRef, useContext} from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useUri } from './_layout'
export default function CameraPage() {
  
  const { uri } = useUri()
  

  
  return (
 
    <View style={{flex:1}}>
        <Image style = {{flex:1}} source={{uri}} />

    </View>

  )
}

const styles = StyleSheet.create({  container: {
    flex: 1,
    display:'flex',
    flexDirection:'column'
  }})