import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react-native';

const FlightCheckoutScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.iconButton}>
                        <ArrowLeft size={20} color="#0F172A" />
                    </TouchableOpacity>
                    <Text style={styles.title}>Thanh toan</Text>
                    <View style={styles.iconButton} />
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Chuyen bay</Text>
                    <View style={styles.flightRow}>
                        <View>
                            <Text style={styles.flightTime}>08:30</Text>
                            <Text style={styles.flightCode}>HAN</Text>
                        </View>
                        <View style={styles.flightDivider} />
                        <View>
                            <Text style={styles.flightTime}>10:15</Text>
                            <Text style={styles.flightCode}>DAD</Text>
                        </View>
                    </View>
                    <Text style={styles.flightMeta}>Vietnam Airlines · A320</Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Hanh khach</Text>
                    <View style={styles.passengerRow}>
                        <View>
                            <Text style={styles.passengerName}>Nguyen Tien Dat</Text>
                            <Text style={styles.passengerMeta}>Business · B4, B5</Text>
                        </View>
                        <Text style={styles.passengerMeta}>2 nguoi</Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <View style={styles.payHeader}>
                        <Text style={styles.cardTitle}>Phuong thuc thanh toan</Text>
                        <Text style={styles.change}>Thay doi</Text>
                    </View>
                    <View style={styles.paymentRow}>
                        <View style={styles.cardIcon}>
                            <CreditCard size={18} color="#2563EB" />
                        </View>
                        <View>
                            <Text style={styles.paymentTitle}>Vietcombank</Text>
                            <Text style={styles.paymentMeta}>**** 4587</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.summaryCard}>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Gia ve</Text>
                        <Text style={styles.summaryValue}>$120</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Thue va phi</Text>
                        <Text style={styles.summaryValue}>$24</Text>
                    </View>
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryTotal}>Tong</Text>
                        <Text style={styles.summaryTotal}>$144</Text>
                    </View>
                    <View style={styles.secureRow}>
                        <ShieldCheck size={16} color="#22C55E" />
                        <Text style={styles.secureText}>Thanh toan an toan</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.primaryButton}>
                    <Text style={styles.primaryText}>Thanh toan ngay</Text>
                </TouchableOpacity>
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
        gap: 18,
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
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 12,
    },
    cardTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0F172A',
    },
    flightRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    flightTime: {
        fontSize: 20,
        fontWeight: '800',
        color: '#0F172A',
    },
    flightCode: {
        fontSize: 12,
        fontWeight: '700',
        color: '#94A3B8',
        marginTop: 4,
    },
    flightDivider: {
        width: 80,
        height: 2,
        backgroundColor: '#E2E8F0',
    },
    flightMeta: {
        fontSize: 12,
        color: '#94A3B8',
    },
    passengerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    passengerName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    passengerMeta: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 4,
    },
    payHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    change: {
        fontSize: 12,
        color: '#2563EB',
        fontWeight: '700',
    },
    paymentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    cardIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    paymentTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0F172A',
    },
    paymentMeta: {
        fontSize: 12,
        color: '#94A3B8',
    },
    summaryCard: {
        backgroundColor: '#0F172A',
        borderRadius: 20,
        padding: 16,
        gap: 10,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    summaryLabel: {
        color: '#94A3B8',
        fontSize: 12,
    },
    summaryValue: {
        color: '#E2E8F0',
        fontWeight: '700',
    },
    summaryDivider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.12)',
    },
    summaryTotal: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '800',
    },
    secureRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginTop: 8,
    },
    secureText: {
        color: '#86EFAC',
        fontSize: 12,
    },
    primaryButton: {
        marginTop: 8,
        paddingVertical: 16,
        borderRadius: 18,
        backgroundColor: '#2563EB',
        alignItems: 'center',
    },
    primaryText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default FlightCheckoutScreen;
