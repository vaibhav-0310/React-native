import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ContactList() {
    const contact=[
        {
            uid: 1,
            name: 'Hitesh Choudhary',
            status: 'Just an extra ordinary teacher',
            imageUrl: 'https://avatars.githubusercontent.com/u/11613311?v=4',
          },
          {
            uid: 2,
            name: 'Vaibhav Bhargav',
            status: 'I ❤️ To Code',
            imageUrl: 'https://avatars.githubusercontent.com/u/119117389?v=4',
          },
          {
            uid: 3,
            name: 'Sanket Singh',
            status: 'Making your GPay smooth',
            imageUrl: 'https://avatars.githubusercontent.com/u/29747452?v=4',
          },
          {
            uid: 4,
            name: 'Anirudh Jwala',
            status: 'Building secure Digital banks',
            imageUrl: 'https://avatars.githubusercontent.com/u/25549847?v=4',
          },
        ];
  return (
    <View>
      <Text style={styles.headingText}>ContactList</Text>
      <ScrollView style={styles.container} scrollEnabled={false}>
        {contact.map((contact)=>(
            <View key={contact.uid} style={styles.userCard}>
                <Image source={{uri:contact.imageUrl}}
                style={styles.userImage}
                />
                <View>
                <Text style={styles.username}>{contact.name}</Text>
                <Text style={styles.userStatus}>{contact.status}</Text>
                </View>
            </View>
        ))}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText:{
        fontSize:20,
        fontWeight:'bold',
        paddingHorizontal: 8,
        color:'#FFF'
    },
    container:{
        paddingHorizontal:16,
    },
    userCard:{
      flex:1,
      flexDirection:'row',
      alignItems:'center',
      marginBottom:8,
      backgroundColor:'#8D3DAF',
      padding:4,
      borderRadius:14
    },
    userImage:{
        height:50,
        width:50,
        borderRadius:60 / 2 ,
        marginRight:14
    },
    username:{
         color:'#fff',
         fontSize:16,
         fontWeight:'600'
    },
    userStatus:{
         color:'#fff'
    }
})