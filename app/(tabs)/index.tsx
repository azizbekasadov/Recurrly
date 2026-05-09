import "@/global.css"

import { Text, View } from "react-native";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

export default function Index() {
  return (
   <SafeAreaView className="flex-1" style={{ backgroundColor: colors.background }}>
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-xl font-bold text-black">Tab to review! Welcome to Nativewind!</Text>

        <Link href="/onboarding" className="mt-4 rounded bg-primary text-white p-4">Go to Onboarding</Link>
        <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary text-white p-4">Go to Sign In</Link>
        <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary text-white p-4">Go to Sign Up</Link>
        <Link href='/subscriptions/spotify'>Spotify Subscriptions</Link>
        <Link
          href={{
            pathname: "/subscriptions/[id]",
            params: { id: "claude" }
          }}
        >
        Subscription Claude Max
        </Link>
      </View>
   </SafeAreaView>
  );
}