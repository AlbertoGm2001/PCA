import axios from 'axios';
import { Platform } from 'react-native';

const BASE_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8000' : 'http://localhost:8000';

export const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Event {
    id: number;
    name: string;
    type: string;
    date: string; // ISO string
    min_level: number;
    max_slots: number;
    price: number;
    participants: any[];
}

export interface Class {
    id: number;
    coach_id: number;
    schedule: string; // ISO string
    level_required: number;
    max_students: number;
    students: any[];
}

export interface Announcement {
    id: number;
    title: string;
    content: string;
    created_at: string;
    images: string;
    author_id: number;
}

export const fetchEvents = async () => {
    const response = await api.get<Event[]>('/events');
    return response.data;
};

export const fetchMyEvents = async () => {
    // Requires auth token, for now simplified
    const response = await api.get<Event[]>('/events/mine');
    return response.data;
}

export const fetchClasses = async () => {
    const response = await api.get<Class[]>('/classes');
    return response.data;
};

export const fetchMyClasses = async () => {
    // Requires auth token, for now simplified
    const response = await api.get<Class[]>('/classes/mine');
    return response.data;
}

export const fetchAnnouncements = async () => {
    const response = await api.get<Announcement[]>('/announcements');
    return response.data;
};
