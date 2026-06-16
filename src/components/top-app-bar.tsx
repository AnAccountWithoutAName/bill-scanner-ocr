import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { CircleUser, Settings, Bell} from 'lucide-react-native'



const app_bar = () => {
  return (
    <View style={styles.bar}>
      <View style={styles.leftContent}>
      <CircleUser style={styles.icon} />
      <Text style={styles.text}>Welcome!</Text>
      </View>  
      <View style = {styles.rightContent}>
      <Bell style={styles.icon} />
      <Settings style={styles.icon} />
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
    bar: {
        width: '100%',
        height: 112,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    leftContent: {
        display: 'flex',
        flexDirection:'column',
        justifyContent: 'space-between'
    },


    rightContent: {
        display: 'flex',
        flexDirection: 'row',
    },
    icon: {
        width: 32,
        height: 32,
        marginTop: 16,
        marginLeft: 16,
        marginRight: 16,
    },

    text: {
        fontSize: 32,
        marginTop: 16,
        marginLeft: 16,
        fontWeight: 'bold'
    }



})


    
export default app_bar