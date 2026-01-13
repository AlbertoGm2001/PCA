import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface SectionHeaderProps {
    title: string;
    icon: LucideIcon;
}

export default function SectionHeader({ title, icon: Icon }: SectionHeaderProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <View style={styles.container}>
            <Icon size={24} color={theme.primary} />
            <Text style={[styles.title, { color: theme.primary }]}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        marginTop: 20,
        paddingHorizontal: 16,
        gap: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
