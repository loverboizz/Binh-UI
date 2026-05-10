import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Info, Phone, PhoneOff } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';

const CallHistoryScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View />
                <View style={styles.editPill}>
                    <Text style={styles.editText}>Sua</Text>
                </View>
            </View>

            <Text style={styles.title}>Gan day</Text>

            <View style={styles.tabs}>
                <TouchableOpacity style={styles.tabActive}>
                    <Text style={styles.tabActiveText}>Tat ca</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.tab}>
                    <Text style={styles.tabText}>Cuoc goi nho</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.card}>
                <TouchableOpacity
                    style={styles.callRow}
                    onPress={() => navigation.navigate('IncomingCall' as never)}
                    activeOpacity={0.85}
                >
                    <View style={styles.callLeft}>
                        <View style={[styles.badge, styles.badgeMissed]}>
                            <PhoneOff size={16} color={Colors.secondary} />
                        </View>
                        <View>
                            <Text style={[styles.name, styles.nameMissed]}>Giam doc Minh</Text>
                            <Text style={styles.meta}>Di dong</Text>
                        </View>
                    </View>
                    <View style={styles.callRight}>
                        <Text style={styles.timeText}>10:45</Text>
                        <View style={styles.infoCircle}>
                            <Info size={14} color={Colors.primary} />
                        </View>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.callRow, styles.callRowLast]}
                    onPress={() => navigation.navigate('ActiveCall' as never)}
                    activeOpacity={0.85}
                >
                    <View style={styles.callLeft}>
                        <View style={styles.badgeCall}>
                            <Phone size={16} color={Colors.primary} />
                        </View>
                        <View>
                            <Text style={styles.name}>Alex Design</Text>
                            <Text style={styles.meta}>Di dong</Text>
                        </View>
                    </View>
                    <View style={styles.callRight}>
                        <Text style={styles.timeText}>Hom qua</Text>
                        <View style={styles.infoCircle}>
                            <Info size={14} color={Colors.primary} />
                        </View>
                    </View>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.dialFab}
                onPress={() => navigation.navigate('Dialer' as never)}
                activeOpacity={0.85}
            >
                <Phone size={20} color={Colors.white} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 8,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    title: {
        marginTop: 8,
        fontSize: 24,
        fontWeight: '700',
        color: Colors.text,
    },
    editPill: {
        backgroundColor: Colors.blueLight,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    editText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
    },
    tabs: {
        flexDirection: 'row',
        gap: 24,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        marginTop: 12,
    },
    tabActive: {
        paddingBottom: 10,
        borderBottomWidth: 2,
        borderBottomColor: Colors.primary,
    },
    tab: {
        paddingBottom: 10,
    },
    tabActiveText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    tabText: {
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    card: {
        marginTop: 18,
        backgroundColor: Colors.white,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#EEF2F7',
    },
    dialFab: {
        position: 'absolute',
        right: 24,
        bottom: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    callRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    callRowLast: {
        borderBottomWidth: 0,
    },
    callLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    badge: {
        width: 38,
        height: 38,
        borderRadius: 19,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FEE2E2',
    },
    badgeMissed: {
        backgroundColor: '#FEE2E2',
    },
    badgeCall: {
        width: 38,
        height: 38,
        borderRadius: 19,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E0ECFF',
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.text,
    },
    nameMissed: {
        color: '#EF4444',
    },
    meta: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    callRight: {
        alignItems: 'flex-end',
        gap: 6,
    },
    timeText: {
        fontSize: 11,
        color: Colors.textSecondary,
    },
    infoCircle: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#E7F0FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default CallHistoryScreen;
