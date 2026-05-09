import { Stack } from "expo-router"
import { SafeAreaView } from "react-native-safe-area-context";

export default function SubscriptionsLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name='index'/>
                <Stack.Screen name='[id]'/>
            </Stack>
    );
}