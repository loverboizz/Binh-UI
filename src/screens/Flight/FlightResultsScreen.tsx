import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react-native';
import FlightTicketCard from '../../components/FlightTicketCard';

const FlightResultsScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.iconButton}>
                        <ArrowLeft size={20} color="#0F172A" />
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.route}>Ha Noi - Da Nang</Text>
                        <Text style={styles.meta}>12 Thang 5, 2 hanh khach</Text>
                    </View>
                    <TouchableOpacity style={styles.iconButton}>
                        <SlidersHorizontal size={18} color="#0F172A" />
                    </TouchableOpacity>
                </View>

                <View style={styles.filters}>
                    <View style={[styles.filterPill, styles.filterActive]}>
                        <Text style={styles.filterActiveText}>Pho bien</Text>
                    </View>
                    <View style={styles.filterPill}>
                        <Text style={styles.filterText}>Gia re</Text>
                    </View>
                    <View style={styles.filterPill}>
                        <Text style={styles.filterText}>Nhanh nhat</Text>
                    </View>
                </View>

                <View style={styles.list}>
                    <FlightTicketCard
                        airline="Vietnam Airlines"
                        price="$120"
                        departTime="08:30"
                        departCode="HAN"
                        arriveTime="10:15"
                        arriveCode="DAD"
                        duration="1h 45m"
                    />
                    <FlightTicketCard
                        airline="Bamboo Airways"
                        price="$98"
                        departTime="09:45"
                        departCode="HAN"
                        arriveTime="11:20"
                        arriveCode="DAD"
                        duration="1h 35m"
                        accentColor="#0EA5E9"
                        iconBackground="#E0F2FE"
                    />
                    <FlightTicketCard
                        airline="Vietjet Air"
                        price="$76"
                        departTime="12:10"
                        departCode="HAN"
                        arriveTime="13:55"
                        arriveCode="DAD"
                        duration="1h 45m"
                        accentColor="#F97316"
                        iconBackground="#FFEDD5"
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    content: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
        gap: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    route: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0F172A',
    },
    meta: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    filters: {
        flexDirection: 'row',
        gap: 12,
    },
    filterPill: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    filterActive: {
        backgroundColor: '#0F172A',
        borderColor: '#0F172A',
    },
    filterText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
    },
    filterActiveText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    list: {
        gap: 16,
    },
});

export default FlightResultsScreen;
