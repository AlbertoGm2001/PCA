import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Text, RefreshControl, Platform } from 'react-native';
import { Megaphone, Calendar, ClipboardList, ChevronRight } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import SectionHeader from '@/components/SectionHeader';
import AnnouncementCard from '@/components/AnnouncementCard';
import EventCard from '@/components/EventCard';
import ClassCard from '@/components/ClassCard';
import { Announcement, Class, Event, fetchAnnouncements, fetchEvents, fetchMyClasses } from '@/services/api';

// Mock Data for Visual Validation (in case backend auth is missing)
const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: 1, title: '¡Torneo de Primavera este Sábado!', content: 'Inscripciones abiertas hasta el viernes 22. No te quedes fuera de este gran evento.', created_at: new Date().toISOString(), images: '', author_id: 1 },
  { id: 2, title: 'Nuevo Horario Verano', content: 'Clases por la mañana y tarde disponibles a partir del 1 de Junio.', created_at: new Date().toISOString(), images: '', author_id: 1 },
];

const MOCK_EVENTS: Event[] = [
  { id: 1, name: 'Torneo de Primavera', type: 'tournament', date: new Date(Date.now() + 86400000).toISOString(), min_level: 2.0, max_slots: 16, price: 20, participants: [] },
  { id: 2, name: 'Quedada Nocturna', type: 'social', date: new Date(Date.now() + 172800000).toISOString(), min_level: 1.0, max_slots: 8, price: 10, participants: [] },
];

const MOCK_CLASSES: Class[] = [
  { id: 1, coach_id: 1, schedule: new Date().toISOString(), level_required: 3.5, max_students: 4, students: [] },
  { id: 2, coach_id: 2, schedule: new Date(Date.now() + 86400000 * 2).toISOString(), level_required: 2.0, max_students: 4, students: [] },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const [announcements, setAnnouncements] = useState<Announcement[]>(MOCK_ANNOUNCEMENTS);
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [myClasses, setMyClasses] = useState<Class[]>(MOCK_CLASSES);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      // In a real app, we would handle auth token here.
      // For now, we attempt fetch, but if it fails (401), we keep MOCK data.
      const [fetchedAnnouncements, fetchedEvents, fetchedClasses] = await Promise.allSettled([
        fetchAnnouncements(),
        fetchEvents(),
        fetchMyClasses() // This will fail without token
      ]);

      if (fetchedAnnouncements.status === 'fulfilled') setAnnouncements(fetchedAnnouncements.value);
      if (fetchedEvents.status === 'fulfilled') setEvents(fetchedEvents.value);
      if (fetchedClasses.status === 'fulfilled') setMyClasses(fetchedClasses.value);

    } catch (error) {
      console.log("Error loading data, using mocks", error);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    // loadData(); // Comments out to force MOCK data for design review first
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    // loadData();
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >

      {/* Announcements Section */}
      <View style={styles.sectionHeaderContainer}>
        <SectionHeader title="Últimos Comunicados" icon={Megaphone} />
      </View>
      <View>
        {announcements.map((item) => (
          <AnnouncementCard key={item.id} announcement={item} />
        ))}
        <TouchableOpacity style={styles.seeMore}>
          <Text style={[styles.seeMoreText, { color: theme.text }]}>Ver más</Text>
          <ChevronRight size={16} color={theme.text} opacity={0.5} />
        </TouchableOpacity>
      </View>

      {/* Events Section - Horizontal Scroll */}
      <View style={styles.sectionHeaderContainer}>
        <SectionHeader title="Próximos Eventos" icon={Calendar} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalScroll}
      >
        {events.map((item) => (
          <View key={item.id} style={{ width: 300, marginRight: -8 }}>
            <EventCard event={item} isRegistered={false} />
          </View>
        ))}
      </ScrollView>

      {/* My Classes Section */}
      <View style={styles.sectionHeaderContainer}>
        <SectionHeader title="Mis Próximas Clases" icon={ClipboardList} />
      </View>
      <View style={{ marginBottom: 20 }}>
        {myClasses.map((item) => (
          <ClassCard key={item.id} lesson={item} isRegistered={true} />
        ))}
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  sectionHeaderContainer: {
    marginTop: 8,
  },
  seeMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 16,
    marginBottom: 8,
  },
  seeMoreText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
    opacity: 0.6,
  },
  horizontalScroll: {
    paddingRight: 24,
  }
});
