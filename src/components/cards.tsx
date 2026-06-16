import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'

type cardProps = {
    groupName: string
    image?: string,
    owed: number,
    currency: string,

}

const cards = ({groupName,image,owed,currency}: cardProps) => {
  
  return (
    <View style={styles.itemlist}>
        <Image source = {{
            uri: 'http://placehold.co/120x120?text=Group'
        }} style = {styles.image} /> 
        <View style = {styles.texts}>
            <Text style={styles.groupName}>{groupName}</Text>
            <Text style={styles.owed}>You owe {currency}{owed}</Text>

        </View>

      
    </View>
  )
}

const styles = StyleSheet.create({


    itemlist:{
        display: 'flex',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'flex-start',
        gap:8

    },

    image:{
        width: 120,
        height: 120,
        borderRadius: 16,
        margin:5
    },

    texts:{
        display:'flex',
        flexDirection: 'column',
        justifyContent: 'center'
    },

    groupName:{
        fontSize: 22,
        


    },

    owed: {
        fontSize: 24,
        fontWeight:'500',

    }

})

export default cards