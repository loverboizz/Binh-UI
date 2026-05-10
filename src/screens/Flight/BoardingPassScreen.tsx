import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Share2 } from 'lucide-react-native';

const BoardingPassScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.iconButton}>
                        <ArrowLeft size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Boarding Pass</Text>
                    <TouchableOpacity style={styles.iconButton}>
                        <Share2 size={18} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                <View style={styles.passCard}>
                    <View style={styles.routeRow}>
                        <View>
                            <Text style={styles.airportCode}>HAN</Text>
                            <Text style={styles.city}>Ha Noi</Text>
                        </View>
                        <View style={styles.routeLine} />
                        <View>
                            <Text style={styles.airportCode}>DAD</Text>
                            <Text style={styles.city}>Da Nang</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <View>
                            <Text style={styles.infoLabel}>Gio</Text>
                            <Text style={styles.infoValue}>08:30</Text>
                        </View>
                        <View>
                            <Text style={styles.infoLabel}>Gate</Text>
                            <Text style={styles.infoValue}>A12</Text>
                        </View>
                        <View>
                            <Text style={styles.infoLabel}>Seat</Text>
                            <Text style={styles.infoValue}>B4</Text>
                        </View>
                        <View>
                            <Text style={styles.infoLabel}>Class</Text>
                            <Text style={styles.infoValue}>Biz</Text>
                        </View>
                    </View>

                    <View style={styles.separator} />

                    <View style={styles.qrArea}>
                        <View style={styles.qrBox} />
                        <View>
                            <Text style={styles.passengerName}>Nguyen Tien Dat</Text>
                            <Text style={styles.ticketMeta}>VN2304 · 20AUG</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.primaryButton}>
                    <Text style={styles.primaryText}>Luu vao Apple Wallet</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1D4ED8',
    },
    content: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 32,
        gap: 24,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '800',
    },
    passCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        padding: 20,
        gap: 20,
    },
    routeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    airportCode: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0F172A',
    },
    city: {
        fontSize: 12,
        color: '#94A3B8',
    },
    routeLine: {
        flex: 1,
        height: 2,
        marginHorizontal: 12,
        backgroundColor: '#E2E8F0',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoLabel: {
        fontSize: 11,
        color: '#94A3B8',
    },
    infoValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
        marginTop: 4,
    },
    separator: {
        height: 1,
        backgroundColor: '#E2E8F0',
    },
    qrArea: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    qrBox: {
        width: 90,
        height: 90,
        borderRadius: 16,
        backgroundColor: '#E2E8F0',
    },
    passengerName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0F172A',
    },
    ticketMeta: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 4,
    },
    primaryButton: {
        backgroundColor: '#0F172A',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
    },
    primaryText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});

export default BoardingPassScreen;
