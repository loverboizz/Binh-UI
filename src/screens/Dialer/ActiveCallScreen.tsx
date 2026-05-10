import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Grid, MicOff, PhoneOff, User, Video, Volume2 } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';

const ActiveCallScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.center}>
                <Text style={styles.name}>Alex Design</Text>
                <View style={styles.timerPill}>
                    <Text style={styles.timerText}>04:25</Text>
                </View>
                <View style={styles.avatarWrap}>
                    <View style={styles.avatarRing} />
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>AD</Text>
                    </View>
                </View>
            </View>

            <View style={styles.actionGrid}>
                <View style={styles.actionRow}>
                    <ActionItem icon={<MicOff size={20} color={Colors.textSecondary} />} label="TAT TIENG" />
                    <ActionItem icon={<Grid size={20} color={Colors.textSecondary} />} label="BAN PHIM" />
                    <ActionItem
                        icon={<Volume2 size={20} color={Colors.primary} />}
                        label="LOA NGOAI"
                        active
                    />
                </View>
                <View style={styles.actionRow}>
                    <ActionItem icon={<User size={20} color={Colors.textSecondary} />} label="THEM" />
                    <ActionItem
                        icon={<Video size={20} color={Colors.textSecondary} />}
                        label="VIDEO"
                        onPress={() => navigation.navigate('VideoCall' as never)}
                    />
                    <ActionItem icon={<User size={20} color={Colors.textSecondary} />} label="DANH BA" />
                </View>
            </View>

            <TouchableOpacity style={styles.endButton} onPress={() => navigation.goBack()}>
                <PhoneOff size={24} color={Colors.white} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const ActionItem = ({ icon, label, active = false, onPress }: any) => (
    <TouchableOpacity style={styles.actionItem} onPress={onPress} activeOpacity={0.85}>
        <View style={[styles.actionIcon, active && styles.actionIconActive]}>{icon}</View>
        <Text style={[styles.actionLabel, active && styles.actionLabelActive]}>{label}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    center: {
        alignItems: 'center',
        marginTop: 24,
        gap: 12,
    },
    name: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.text,
    },
    timerPill: {
        backgroundColor: '#E7F0FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    timerText: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
    },
    avatarWrap: {
        width: 180,
        height: 180,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarRing: {
        position: 'absolute',
        width: 170,
        height: 170,
        borderRadius: 85,
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    avatar: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 6,
    },
    avatarText: {
        color: Colors.white,
        fontSize: 40,
        fontWeight: '700',
    },
    actionGrid: {
        marginTop: 20,
        gap: 16,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    actionItem: {
        alignItems: 'center',
        width: '30%',
        gap: 8,
    },
    actionIcon: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#F5F7FB',
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionIconActive: {
        backgroundColor: '#E7F0FF',
    },
    actionLabel: {
        fontSize: 10,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    actionLabelActive: {
        color: Colors.primary,
    },
    endButton: {
        marginTop: 24,
        alignSelf: 'center',
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#EF4444',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
});

export default ActiveCallScreen;
