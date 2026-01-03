import { View, Text } from 'react-native';
import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons'; // Using FontAwesome for solid standard icons
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring } from 'react-native-reanimated';

// --- Constants: IMDb Color Theme ---
const COLORS = {
    primary: '#F5C518', // IMDb Gold
    background: '#121212', // Dark background
    surface: '#1F1F1F', // Slightly lighter for tab bar
    inactive: '#FFFFFF', // White for inactive icons
    textActive: '#000000', // Black text on Gold
};

interface TabIconProps {
    iconName: keyof typeof FontAwesome.glyphMap;
    title: string;
    focused: boolean;
}

// --- Reusable Animated Tab Component ---
const TabIcon = ({ iconName, title, focused }: TabIconProps) => {
    // Animation Values
    const width = useSharedValue(focused ? 110 : 50);
    const opacity = useSharedValue(focused ? 1 : 0);

    // Trigger animations when 'focused' changes
    React.useEffect(() => {
        width.value = withSpring(focused ? 110 : 50, { damping: 15 });
        opacity.value = withTiming(focused ? 1 : 0, { duration: 200 });
    }, [focused]);

    // Animated Styles
    const containerStyle = useAnimatedStyle(() => {
        return {
            width: width.value,
        };
    });

    const textStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
            display: opacity.value === 0 ? 'none' : 'flex', // Hide text layout when invisible
        };
    });

    return (
        <Animated.View
            className={`flex-row items-center justify-center rounded-full h-12 ${focused ? 'bg-[#F5C518]' : 'bg-transparent'}`}
            style={containerStyle}
        >
            <FontAwesome
                name={iconName}
                size={20}
                color={focused ? COLORS.textActive : COLORS.inactive}
            />

            {focused && (
                <Animated.Text
                    className="ml-2 text-black font-bold text-sm"
                    style={textStyle}
                    numberOfLines={1}
                >
                    {title}
                </Animated.Text>
            )}
        </Animated.View>
    );
};

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: COLORS.surface,
                    borderTopColor: '#2C2C2C', // Subtle border
                    height: 80, // Taller for modern feel
                    paddingTop: 10,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon iconName="home" title="Home" focused={focused} />
                    ),
                }}
            />

            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon iconName="search" title="Search" focused={focused} />
                    ),
                }}
            />

            <Tabs.Screen
                name="saved"
                options={{
                    title: 'Saved',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon iconName="bookmark" title="Saved" focused={focused} />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon iconName="user" title="Profile" focused={focused} />
                    ),
                }}
            />

            {/* Hidden Movie Details Tab */}
            <Tabs.Screen
                name="movie"
                options={{
                    href: null,
                }}
            />
        </Tabs>
    );
};

export default _layout;