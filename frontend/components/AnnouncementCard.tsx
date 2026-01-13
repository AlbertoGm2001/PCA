import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Announcement } from '@/services/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface AnnouncementCardProps {
    announcement: Announcement;
}

export default function AnnouncementCard({ announcement }: AnnouncementCardProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];

    return (
        <View style={[styles.card, { backgroundColor: theme.card }]}>
            <Text style={[styles.title, { color: theme.primary }]}>{announcement.title}</Text>
            <Text style={[styles.content, { color: theme.text }]} numberOfLines={2}>
                {announcement.content}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        marginHorizontal: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    content: {
        fontSize: 14,
        opacity: 0.8,
    },
});
