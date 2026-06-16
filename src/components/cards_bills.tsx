import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

type carousalPros = {
  image? : string,
  bill_name: string
}

const cards_bill = ({image, bill_name}: carousalPros) => {
  return (
    <View style={styles.cards}>
      <Image defaultSource= {{
            uri: 'https://picsum.photos/120/120'
        }} style = {styles.image}  />
      <Text style = {styles.text}>{bill_name}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  cards:{
    display:'flex',
    flexDirection: 'column',
    gap: 4,
    justifyContent:'flex-start'

  },
  image: {
    width: 96,
    height: 96,
    borderRadius: 16,
  },
  text: {
    fontSize:14
  }
})

export default cards_bill