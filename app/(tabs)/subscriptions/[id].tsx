import "@/global.css"

import React from 'react'
import { Link } from "expo-router";
import { View, Text } from 'react-native'
import { useLocalSearchParams } from 'expo-router'


const SubscriptionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();// destructuring the id from the component 
    return (
        <View>
            <Text>SubscriptionDetails with: {id} </Text>
            <Link href="/">Go back</Link>
        </View>
    )
}

export default SubscriptionDetails