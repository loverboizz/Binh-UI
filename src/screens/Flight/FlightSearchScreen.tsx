import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeftRight, Calendar, Menu, Plane, User } from 'lucide-react-native';

const FlightSearchScreen = () => {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <TouchableOpacity style={styles.iconButton}>
                        <Menu size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>NT</Text>
                    </View>
                </View>

                <Text style={styles.title}>Kham pha the gioi.</Text>
                <Text style={styles.subtitle}>Dat ve may bay de bat dau hanh trinh.</Text>

                <View style={styles.card}>
                    <View style={styles.tabs}>
                        <View style={styles.tabActive}>
                            <Text style={styles.tabActiveText}>Mot chieu</Text>
                        </View>
                        <View style={styles.tabInactive}>
                            <Text style={styles.tabInactiveText}>Khu hoi</Text>
                        </View>
                    </View>

                    <View style={styles.locationRow}>
                        <View style={styles.locationBlock}>
                            <Text style={styles.label}>Tu</Text>
                            <Text style={styles.value}>Ha Noi</Text>
                            <Text style={styles.meta}>HAN</Text>
                        </View>
                        <TouchableOpacity style={styles.swapButton}>
                            <ArrowLeftRight size={18} color="#2563EB" />
                        </TouchableOpacity>
                        <View style={styles.locationBlock}>
                            <Text style={styles.label}>Den</Text>
                            <Text style={styles.value}>Da Nang</Text>
                            <Text style={styles.meta}>DAD</Text>
                        </View>
                    </View>

                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <View style={styles.infoIcon}>
                                <Calendar size={16} color="#2563EB" />
                            </View>
                            <View>
                                <Text style={styles.infoLabel}>Ngay khoi hanh</Text>
                                <Text style={styles.infoValue}>12 Thang 5</Text>
                            </View>
                        </View>
                        <View style={styles.infoItem}>
                            <View style={styles.infoIcon}>
                                <User size={16} color="#2563EB" />
                            </View>
                            <View>
                                <Text style={styles.infoLabel}>Hanh khach</Text>
                                <Text style={styles.infoValue}>2 nguoi</Text>
                            </View>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.primaryButton}>
                        <Plane size={18} color="#FFFFFF" />
                        <Text style={styles.primaryText}>Tim kiem ve</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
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
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 16,
        backgroundColor: '#F97316',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: '#FFFFFF',
        fontWeight: '800',
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 16,
    },
    subtitle: {
        fontSize: 14,
        color: '#CBD5F5',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 28,
        padding: 20,
        gap: 20,
    },
    tabs: {
        flexDirection: 'row',
        gap: 12,
    },
    tabActive: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#0F172A',
        alignItems: 'center',
    },
    tabInactive: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 12,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
    },
    tabActiveText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    tabInactiveText: {
        color: '#64748B',
        fontWeight: '700',
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    locationBlock: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        padding: 16,
        borderRadius: 16,
    },
    label: {
        fontSize: 11,
        color: '#94A3B8',
    },
    value: {
        fontSize: 18,
        fontWeight: '800',
        color: '#0F172A',
        marginTop: 6,
    },
    meta: {
        fontSize: 12,
        color: '#94A3B8',
        marginTop: 2,
    },
    swapButton: {
        width: 46,
        height: 46,
        borderRadius: 16,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoRow: {
        gap: 12,
    },
    infoItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 6,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 14,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoLabel: {
        fontSize: 12,
        color: '#94A3B8',
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
        marginTop: 2,
    },
    primaryButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        borderRadius: 16,
        backgroundColor: '#2563EB',
    },
    primaryText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default FlightSearchScreen;