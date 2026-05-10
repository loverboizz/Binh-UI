import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import SeatCell from '../../components/SeatCell';
import SeatLegendItem from '../../components/SeatLegendItem';

const SeatMapScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.iconButton}>
                        <ArrowLeft size={20} color="#0F172A" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Chon ghe</Text>
                    <View style={styles.iconButton} />
                </View>

                <View style={styles.legendRow}>
                    <SeatLegendItem label="Da dat" variant="booked" />
                    <SeatLegendItem label="Con trong" variant="available" />
                    <SeatLegendItem label="Dang chon" variant="selected" />
                </View>

                <View style={styles.planeBody}>
                    <View style={styles.cockpit}>
                        <Text style={styles.cockpitText}>Business</Text>
                    </View>

                    <View style={styles.seatSection}>
                        {['A', 'B', 'C', 'D'].map((row) => (
                            <View key={row} style={styles.seatRow}>
                                <SeatCell state="booked" size={44} />
                                <SeatCell state="available" size={44} />
                                <View style={styles.aisle}>
                                    <Text style={styles.aisleText}>{row}</Text>
                                </View>
                                <SeatCell state="selected" size={44} />
                                <SeatCell state="available" size={44} />
                            </View>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.seatSection}>
                        {['E', 'F', 'G', 'H', 'I', 'J'].map((row) => (
                            <View key={row} style={styles.seatRow}>
                                <SeatCell state="available" size={44} />
                                <SeatCell state="booked" size={44} />
                                <View style={styles.aisle}>
                                    <Text style={styles.aisleText}>{row}</Text>
                                </View>
                                <SeatCell state="available" size={44} />
                                <SeatCell state="available" size={44} />
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.bottomCard}>
                    <View>
                        <Text style={styles.seatLabel}>Ghe da chon</Text>
                        <Text style={styles.seatValue}>B4, B5</Text>
                    </View>
                    <TouchableOpacity style={styles.primaryButton}>
                        <Text style={styles.primaryText}>Tiep tuc</Text>
                    </TouchableOpacity>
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
    title: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0F172A',
    },
    legendRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    planeBody: {
        backgroundColor: '#FFFFFF',
        borderRadius: 32,
        paddingVertical: 20,
        paddingHorizontal: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 20,
    },
    cockpit: {
        alignItems: 'center',
    },
    cockpitText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#2563EB',
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    seatSection: {
        gap: 14,
    },
    seatRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    aisle: {
        width: 32,
        alignItems: 'center',
    },
    aisleText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#94A3B8',
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
    },
    bottomCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    seatLabel: {
        fontSize: 12,
        color: '#94A3B8',
    },
    seatValue: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0F172A',
        marginTop: 4,
    },
    primaryButton: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 14,
        backgroundColor: '#2563EB',
    },
    primaryText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});

export default SeatMapScreen;
