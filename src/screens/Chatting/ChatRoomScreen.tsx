import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { ArrowLeft, Phone, Video, Plus, Send } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import ChatAvatar from '../../components/ChatAvatar';
import ChatBubble from '../../components/ChatBubble';

const messageImage = 'https://www.figma.com/api/mcp/asset/2b436e35-a230-4a61-b023-3690100e6291';
const avatarImage = 'https://www.figma.com/api/mcp/asset/87bcea99-2f25-4d1e-b875-499b5313e032';

const ChatRoomScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={18} color="#94A3B8" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('ChatProfile' as never)}>
                    <ChatAvatar initials="AD" image={avatarImage} size={44} online shadow={false} />
                </TouchableOpacity>
                <View style={styles.headerText}>
                    <Text style={styles.headerTitle}>Alex Design</Text>
                    <Text style={styles.headerSubtitle}>Đang hoạt động</Text>
                </View>
                <View style={styles.headerActions}>
                    <Phone size={16} color="#2563EB" />
                    <Video size={16} color="#2563EB" />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
                <View style={styles.rowLeft}>
                    <ChatAvatar initials="AD" size={32} image={avatarImage} />
                    <ChatBubble message="Chào bạn, mình gửi file đính kèm với tone màu xanh sang trọng nhé." />
                </View>
                <View style={styles.rowRight}>
                    <ChatBubble
                        message="Vâng, mình đã nhận được. Thiết kế rất đẹp và sang! Cảm ơn bạn."
                        isMe
                    />
                </View>
                <TouchableOpacity
                    style={styles.rowLeft}
                    onPress={() => navigation.navigate('ChatMediaGallery' as never)}
                    activeOpacity={0.85}
                >
                    <ChatAvatar initials="AD" size={32} image={avatarImage} />
                    <Image source={{ uri: messageImage }} style={styles.mediaImage} />
                </TouchableOpacity>
            </ScrollView>

            <View style={styles.inputBar}>
                <TouchableOpacity
                    style={styles.inputButton}
                    onPress={() => navigation.navigate('ChatMediaGallery' as never)}
                >
                    <Plus size={16} color="#2563EB" />
                </TouchableOpacity>
                <View style={styles.inputField}>
                    <TextInput
                        placeholder="Nhắn tin..."
                        placeholderTextColor="#9CA3AF"
                        style={styles.inputText}
                    />
                </View>
                <TouchableOpacity style={styles.sendButton}>
                    <Send size={12} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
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
        gap: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        backgroundColor: '#FFFFFF',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    headerText: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 14,
        fontWeight: '800',
        color: '#0F172A',
    },
    headerSubtitle: {
        fontSize: 11,
        color: '#64748B',
        marginTop: 2,
    },
    headerActions: {
        flexDirection: 'row',
        gap: 12,
        paddingRight: 4,
    },
    messages: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        gap: 20,
        backgroundColor: '#F8FAFC',
        minHeight: 500,
    },
    rowLeft: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: 12,
    },
    rowRight: {
        alignSelf: 'flex-end',
    },
    mediaImage: {
        width: 180,
        height: 180,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    inputBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 16,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        backgroundColor: '#FFFFFF',
    },
    inputButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    inputField: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        borderRadius: 999,
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    inputText: {
        fontSize: 14,
        color: '#0F172A',
    },
    sendButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#2563EB',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
    },
});

export default ChatRoomScreen;
