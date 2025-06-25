import ActionCard from '@/components/ActionCard'
import ContactList from '@/components/ContactList'
import Elevated from '@/components/Elevated'
import FancyCards from '@/components/FancyCards'
import FlatCards from '@/components/FlatCards'
import React from 'react'
import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const _layout = () => {
  return (
    <SafeAreaView style={{backgroundColor:'black'}} >
      <ScrollView >
      <FlatCards/>
      <Elevated/>
      <FancyCards/>
      <ContactList/>
      <ActionCard/>
      </ScrollView>
    </SafeAreaView>
  )
}

export default _layout