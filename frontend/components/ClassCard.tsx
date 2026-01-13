import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Class } from '@/services/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

interface ClassCardProps {
    lesson: Class;
    isRegistered?: boolean;
}

export default function ClassCard({ lesson, isRegistered = false }: ClassCardProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const date = new Date(lesson.schedule);
    const formattedTime = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const formattedDate = date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <View style={[styles.card, { backgroundColor: theme.card }]}>
            <View style={styles.header}>
                <View>
                    <Text style={[styles.title, { color: theme.primary }]}>Clase de Nivel {lesson.level_required}</Text>
                    <Text style={[styles.date, { color: theme.text }]}>{formattedDate}, {formattedTime} hs</Text>
                </View>

                {isRegistered && (
                    <TouchableOpacity style={[styles.button, { backgroundColor: '#FF3B30' }]}>
                        <Text style={styles.buttonText}>Desapuntarse</Text>
                    </TouchableOpacity>
                )}
            </View>

            {!isRegistered && (
                <View style={styles.imageBanner}>
                    {/* Decorative banner */}
                    <View style={[styles.overlay, { backgroundColor: theme.secondary + '40' }]} />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        marginHorizontal: 16,
        marginBottom: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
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
        paddingVertical: 6,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 12,
    },
    imageBanner: {
        height: 60,
        backgroundColor: '#eee',
        marginTop: 12,
        borderRadius: 8,
        overflow: 'hidden',
    },
    overlay: {
        flex: 1,
    }
});
