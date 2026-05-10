import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Phone, PhoneOff } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';

const IncomingCallScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.center}>
                <View style={styles.avatarWrap}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>AD</Text>
                    </View>
                </View>
                <Text style={styles.name}>Alex Design</Text>
                <Text style={styles.status}>Dang goi dien thoai...</Text>
            </View>

            <View style={styles.actions}>
                <View style={styles.actionItem}>
                    <TouchableOpacity
                        style={[styles.circleButton, styles.reject]}
                        onPress={() => navigation.goBack()}
                    >
                        <PhoneOff size={24} color={Colors.white} />
                    </TouchableOpacity>
                    <Text style={styles.actionLabel}>TU CHOI</Text>
                </View>
                <View style={styles.actionItem}>
                    <TouchableOpacity
                        style={[styles.circleButton, styles.accept]}
                        onPress={() => navigation.navigate('ActiveCall' as never)}
                    >
                        <Phone size={24} color={Colors.white} />
                    </TouchableOpacity>
                    <Text style={styles.actionLabel}>TRA LOI</Text>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B1B3A',
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
    },
    avatarWrap: {
        width: 150,
        height: 150,
        borderRadius: 75,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1E3A8A',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 18,
        elevation: 6,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        color: Colors.primary,
        fontSize: 40,
        fontWeight: '700',
    },
    name: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.white,
    },
    status: {
        fontSize: 14,
        color: '#CBD5E1',
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginBottom: 40,
    },
    actionItem: {
        alignItems: 'center',
        gap: 10,
    },
    circleButton: {
        width: 72,
        height: 72,
        borderRadius: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    reject: {
        backgroundColor: '#EF4444',
    },
    accept: {
        backgroundColor: '#22C55E',
    },
    actionLabel: {
        fontSize: 11,
        letterSpacing: 1,
        color: Colors.white,
    },
});

export default IncomingCallScreen;
