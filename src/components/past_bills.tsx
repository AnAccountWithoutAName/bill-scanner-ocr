import { View, Text , StyleSheet, FlatList } from 'react-native'
import { Move, MoveRight } from 'lucide-react-native'
import React from 'react'

import BillCard from './cards_bills'

type carousalPros = {
  image? : string,
  bill_name: string
}

const past_bills = () => {
  const mockData: carousalPros[] = Array.from({length: 4}, (_,k) => ({
    bill_name: `Bill ${k+1}`
  }))
  return (
    <>
    <View style={styles.header}>
    <Text style = {styles.headerTitle}>Past Bills </Text>
    <MoveRight style = {styles.headerIcon} />

    </View>
    <FlatList 
    horizontal
    pagingEnabled
    contentContainerStyle = {{gap: 8, paddingLeft: 16}}
    data = {mockData}
    renderItem={({item:{image,bill_name}}) => (<BillCard bill_name={bill_name} />)}
    scrollEnabled={false}

    />
    </>

  )
}

const styles = StyleSheet.create({
  header:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
   // height: 48,
    padding: 16

  },
  headerTitle:{
    fontSize: 22,

  },
  headerIcon: {
    width: 24,
    height: 24,
    marginTop: 4,
  }
})

export default past_bills