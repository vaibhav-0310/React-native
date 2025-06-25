import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'

export default function FancyCards() {
    return (
        <View>
            <Text style={styles.headingText}>Trending Places</Text>
            <View style={[styles.card, styles.cardElevated]}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1705861145347-254fcb6685d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aGF3YSUyMG1haGFsfGVufDB8fDB8fHww' }}
                    style={styles.cardImage}
                />
                <View style={styles.cardBody}>
                    <Text style={styles.cardTitle}>Hawa Mahal</Text>
                    <Text style={styles.cardLabel}>Pink City,
                        Jaipur</Text>
                    <Text style={styles.cardDescription}>Hawa Mahal in Jaipur, also known as the "Palace of Winds," is a stunning five-story pink sandstone structure built in 1799 for royal women to observe street festivities while remaining unseen.</Text>
                    <Text style={styles.cardFooter}>12 mins away</Text>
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
        color:'#FFF'
    },
    card: {
        width:368,
        borderRadius:6,
        marginVertical:12,
        marginHorizontal:13
    },
    cardElevated: {
        padding:5,
         backgroundColor:"#FFFFFF",
         elevation:4,
         shadowOffset:{
            width:1,
            height:1
         }
    },
    cardImage: {
        height: 250,
        marginBottom:10,
        borderRadius:6
    },
    cardBody:{
        flex:1,
        flexGrow:1,
       
    },
    cardTitle:{
        fontSize:22,
        fontWeight:'bold',
        marginBottom:6
    },
    cardLabel:{
        fontSize:16,
        fontWeight:'900',
        marginBottom:4
    },
    cardDescription:{
        color:'#242B2E',
        fontSize:12,
        fontWeight:'500',
        marginBottom:10,
        flexShrink:1,
        marginTop:6
    },
    cardFooter:{
        fontSize:10,
    }
})