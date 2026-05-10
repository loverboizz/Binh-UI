import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type ChatBubbleProps = {
    message: string;
    isMe?: boolean;
};

const ChatBubble = ({ message, isMe = false }: ChatBubbleProps) => {
    return (
        <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleOther]}>
            <Text style={[styles.text, isMe ? styles.textMe : styles.textOther]}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    bubble: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderRadius: 24,
        maxWidth: '86%',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.06,
        shadowRadius: 2,
        elevation: 2,
    },
    bubbleOther: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        borderBottomLeftRadius: 0,
    },
    bubbleMe: {
        backgroundColor: '#2563EB',
        borderBottomRightRadius: 0,
    },
    text: {
        fontSize: 14,
        lineHeight: 22.5,
    },
    textOther: {
        color: '#334155',
    },
    textMe: {
        color: '#FFFFFF',
        fontWeight: '500',
    },
});

export default ChatBubble;
