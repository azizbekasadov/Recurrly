import { Tabs } from "expo-router";
import { tabs } from "@/constants/data";
import { View, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, components } from "@/constants/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const tabBar = components.tabBar;

const TabLayout = () => {
    const insets = useSafeAreaInsets();

    const TabIcon = ({ focused, icon }: TabIconProps) => {
        return (
            <View className='tabs-icon'>
                 <View
                    style={{
                        width: tabBar.iconSize * 2,
                        height: tabBar.iconSize * 2,
                        borderRadius: tabBar.iconSize,
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: focused ? colors.accent : "transparent",
                    }}
                 >
                    <Image 
                        source={icon} 
                        resizeMode='contain'
                        style={{
                            width: tabBar.iconSize,
                            height: tabBar.iconSize,
                        }} 
                        className='tabs-glyph'
                    />
                </View>
            </View>
        );
    };
        
    return <Tabs 
        screenOptions={{ 
            headerShown: false, 
            tabBarShowLabel: false, 
            tabBarStyle: {
                position: 'absolute',
                bottom: Math.max(insets.bottom, tabBar.horizontalInset),
                height: tabBar.height,
                marginHorizontal: tabBar.horizontalInset,
                borderRadius: tabBar.radius,
                backgroundColor: colors.primary,
                borderTopWidth: 0, 
                elevation: 0,
            },
            tabBarItemStyle: {
                paddingVertical: (tabBar.height / 2) - (tabBar.iconFrame * 1.6),
                paddingTop: 7
            },
            tabBarIconStyle: {
                width: tabBar.iconFrame,
                height: tabBar.iconFrame, 
                alignItems: 'center'
            }
    }}>
       { tabs.map((tab) => (
            <Tabs.Screen 
            key={tab.name} 
            name={tab.name}     
            options={{ 
                title: tab.title,
                tabBarIcon: ({ focused }) => (
                    <TabIcon focused={focused} icon={tab.icons}/>
                )
            }} />    
        ))}
    </Tabs>
}; // autoreturn

export default TabLayout