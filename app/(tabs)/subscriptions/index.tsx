import "@/global.css"

import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

const Subscriptions = () => {
    return (
        <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
            <View>
                <Text>Subscriptions</Text>
            </View>
        </SafeAreaView>
    )
}

export default Subscriptions