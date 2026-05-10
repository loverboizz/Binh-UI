import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Edit3, Search } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import ChatListItem from '../../components/ChatListItem';

const ChatInboxScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.title}>Tin nhắn</Text>
                <TouchableOpacity style={styles.composeButton}>
                    <Edit3 size={16} color="#2563EB" />
                </TouchableOpacity>
            </View>

            <View style={styles.searchBox}>
                <Search size={16} color="#94A3B8" />
                <TextInput
                    placeholder="Tìm kiếm..."
                    placeholderTextColor="#9CA3AF"
                    style={styles.searchInput}
                />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
                <ChatListItem
                    name="Alex Design"
                    message="Bản thiết kế đã sẵn sàng rồi bạn nhé!"
                    time="12:30"
                    initials="AD"
                    avatarColor="#2563EB"
                    active
                    timeHighlight
                    onPress={() => navigation.navigate('ChatRoom' as never)}
                />
                <ChatListItem
                    name="Nhóm Du Lịch ✈️"
                    message="Minh: Đã đặt vé xong chưa mn?"
                    time="Hôm qua"
                    initials="GT"
                    avatarColor="#0F172A"
                    onPress={() => navigation.navigate('ChatGroupInfo' as never)}
                />
                <ChatListItem
                    name="Jessica"
                    message="Hẹn gặp bạn vào cuối tuần nhé."
                    time="T2"
                    initials="JE"
                    avatarColor="#C084FC"
                    onPress={() => navigation.navigate('ChatProfile' as never)}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingTop: 12,
        paddingBottom: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1E3A8A',
    },
    composeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    searchBox: {
        marginHorizontal: 24,
        marginTop: 8,
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#0F172A',
    },
    list: {
        paddingTop: 16,
    },
});

export default ChatInboxScreen;
