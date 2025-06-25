import React from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ActionCard() {
    function openwebsite(Link: string){
          Linking.openURL(Link);
    }
  return (
    <View>
      <Text style={styles.headingText}>Blog Card</Text>
      <View style={[styles.card,styles.elevatedCard]}>
        <View style={styles.headingContainer}>
            <Text style={styles.headerText}>What's new in JS 2025- ES12</Text>
        </View>
        <Image
        source={{uri:"data:image/png;base64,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"}}
        style={styles.cardImage}
        />
        <View style={styles.bodyContainer}>
            <Text numberOfLines={3}>
            ECMAScript, the standardized version of JavaScript is increasing its popularity and is becoming powerful every day. Since the introduction of ECMAScript 2015 (ES6) which was an immense growth forward, new features are added every year around June
            </Text>
        </View>
        <View style={styles.footerContainer}>
            <TouchableOpacity onPress={()=>{openwebsite('https://dev.to/naimlatifi5/ecmascript-2021-es12-new-features-2l67')}}>
                <Text style={styles.socialLinks}>Read More</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>{openwebsite('https://www.instagram.com/vaibhav_0310/')}}>
                <Text style={styles.socialLinks}>Follow Me</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 20,
        fontWeight: 'bold',
        paddingHorizontal: 8,
        marginTop:12,
        color:'#FFF'
    },
    card:{
        width:350,
        height:360,
        borderRadius:6,
        marginVertical:12,
        marginHorizontal:20,
        padding:6
    },
    elevatedCard:{
        backgroundColor:'#E07C24',
        elevation:3,
        shadowOffset:{
          width:1,
          height:1
        },
        shadowColor:"#333",
        shadowOpacity:0.4
    },
    headingContainer:{
        height:40,
        flexDirection:'row',
        justifyContent:"center",
        alignItems:"center",
    },
    headerText:{
        color:"#000",
        fontSize:16,
        fontWeight:'600'
    },
    cardImage:{
        height:200,
    },
    bodyContainer:{
        
    },
    footerContainer:{
        padding:8,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-evenly'
    },
    socialLinks:{
        fontSize:14,
        color:'000',
        backgroundColor:"#FFF",
        paddingHorizontal:20,
        paddingVertical:6,
        borderRadius:6
    }
})