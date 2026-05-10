import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, BellOff, Search, MoreHorizontal, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import ChatAvatar from '../../components/ChatAvatar';

const ChatGroupInfoScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.heroCard}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <ArrowLeft size={20} color="#64748B" />
                    </TouchableOpacity>

                    <View style={styles.heroAvatar}>
                        <ChatAvatar initials="GT" size={112} backgroundColor="#0F172A" shadow />
                        <View style={styles.cameraBadge}>
                            <Camera size={12} color="#FFFFFF" />
                        </View>
                    </View>

                    <Text style={styles.groupTitle}>Nhóm Du Lịch ✈️</Text>
                    <Text style={styles.groupSubtitle}>12 thành viên • Đang hoạt động</Text>

                    <View style={styles.actionRow}>
                        <View style={styles.actionItem}>
                            <View style={styles.actionIconWrap}>
                                <BellOff size={18} color="#2563EB" />
                            </View>
                            <Text style={styles.actionLabel}>Tắt âm</Text>
                        </View>
                        <View style={styles.actionItem}>
                            <View style={styles.actionIconWrap}>
                                <Search size={18} color="#2563EB" />
                            </View>
                            <Text style={styles.actionLabel}>Tìm kiếm</Text>
                        </View>
                        <View style={styles.actionItem}>
                            <View style={styles.actionIconWrap}>
                                <MoreHorizontal size={18} color="#2563EB" />
                            </View>
                            <Text style={styles.actionLabel}>Thêm</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>THÀNH VIÊN</Text>
                    <View style={styles.memberCard}>
                        <View style={styles.memberRow}>
                            <ChatAvatar initials="MI" size={48} backgroundColor="#F9A8D4" textColor="#000000" />
                            <View style={styles.memberText}>
                                <Text style={styles.memberName}>Minh</Text>
                                <Text style={styles.memberRole}>(Trưởng nhóm)</Text>
                            </View>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.memberRow}>
                            <ChatAvatar initials="LA" size={48} backgroundColor="#C4D600" textColor="#000000" />
                            <Text style={styles.memberName}>Lan</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    container: {
        paddingBottom: 24,
    },
    heroCard: {
        backgroundColor: '#FFFFFF',
        paddingTop: 24,
        paddingBottom: 32,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
        alignItems: 'center',
    },
    backButton: {
        position: 'absolute',
        left: 20,
        top: 18,
    },
    heroAvatar: {
        marginTop: 8,
    },
    cameraBadge: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#2563EB',
        borderWidth: 2,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    groupTitle: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1E3A8A',
        marginTop: 16,
    },
    groupSubtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 32,
        marginTop: 20,
    },
    actionItem: {
        alignItems: 'center',
        gap: 8,
    },
    actionIconWrap: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    actionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#475569',
    },
    section: {
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 0.7,
    },
    memberCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 12,
        marginTop: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    memberRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 8,
    },
    memberText: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    memberName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    memberRole: {
        fontSize: 12,
        color: '#3B82F6',
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#F8FAFC',
        marginHorizontal: 12,
    },
});

export default ChatGroupInfoScreen;
