import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Event } from '@/services/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface EventCardProps {
    event: Event;
    isRegistered?: boolean;
}

export default function EventCard({ event, isRegistered = false }: EventCardProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const date = new Date(event.date);
    const formattedDate = date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.imagePlaceholder}>
                {/* Placeholder for event image - gradient or color */}
                <View style={[styles.overlay, { backgroundColor: theme.primary + '20' }]} />
            </View>

            <View style={styles.content}>
                <Text style={[styles.title, { color: theme.primary }]}>{event.name}</Text>
                <Text style={[styles.date, { color: theme.text }]}>{formattedDate}</Text>

                <TouchableOpacity
                    style={[
                        styles.button,
                        { backgroundColor: isRegistered ? theme.secondary : theme.primary }
                    ]}
                >
                    <Text style={[styles.buttonText, { color: isRegistered ? '#000' : '#fff' }]}>
                        {isRegistered ? '¡Apuntado!' : 'Apuntarse'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        marginHorizontal: 16,
        marginBottom: 12,
        flexDirection: 'row',
        overflow: 'hidden',
        height: 120,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    imagePlaceholder: {
        width: 100,
        backgroundColor: '#ccc',
    },
    overlay: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 12,
        justifyContent: 'space-between',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    date: {
        fontSize: 14,
        opacity: 0.7,
        marginTop: 4,
        textTransform: 'capitalize',
    },
    button: {
        alignSelf: 'flex-start',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 20,
        marginTop: 8,
    },
    buttonText: {
        fontWeight: 'bold',
        fontSize: 12,
    },
});
