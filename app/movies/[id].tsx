import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from 'expo-router'

const DetailsPage = () => {
    const {id} = useLocalSearchParams();

  return (
    <View>
      <Text className='text-red-900 text-3xl font-bold relative top-20'>Your are in the details Page  of the {id}</Text>
    </View>
  )
}

export default DetailsPage

const styles = StyleSheet.create({})