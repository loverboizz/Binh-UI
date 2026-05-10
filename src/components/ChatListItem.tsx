import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import ChatAvatar from './ChatAvatar';

type ChatListItemProps = {
    name: string;
    message: string;
    time: string;
    initials: string;
    avatarColor: string;
    active?: boolean;
    onPress?: () => void;
    timeHighlight?: boolean;
};

const ChatListItem = ({
    name,
    message,
    time,
    initials,
    avatarColor,
    active = false,
    onPress,
    timeHighlight = false,
}: ChatListItemProps) => {
    return (
        <TouchableOpacity
            style={[styles.container, active && styles.activeContainer]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <ChatAvatar initials={initials} backgroundColor={avatarColor} shadow={active} />
            <View style={styles.content}>
                <View style={styles.row}>
                    <Text style={styles.name}>{name}</Text>
                    <Text style={[styles.time, timeHighlight && styles.timeHighlight]}>{time}</Text>
                </View>
                <Text style={styles.message} numberOfLines={1}>
                    {message}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    activeContainer: {
        backgroundColor: 'rgba(239,246,255,0.6)',
    },
    content: {
        flex: 1,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        paddingBottom: 13,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0F172A',
    },
    time: {
        fontSize: 12,
        color: '#94A3B8',
    },
    timeHighlight: {
        color: '#2563EB',
        fontWeight: '700',
    },
    message: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
    },
});

export default ChatListItem;
