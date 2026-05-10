import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

type ChatAvatarProps = {
    size?: number;
    initials: string;
    image?: string;
    backgroundColor?: string;
    textColor?: string;
    shadow?: boolean;
    online?: boolean;
    onlineColor?: string;
    onlineBorderColor?: string;
};

const ChatAvatar = ({
    size = 56,
    initials,
    image,
    backgroundColor = '#2563EB',
    textColor = '#FFFFFF',
    shadow = false,
    online = false,
    onlineColor = '#22C55E',
    onlineBorderColor = '#FFFFFF',
}: ChatAvatarProps) => {
    return (
        <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }, shadow && styles.shadow]}>
            {image ? (
                <Image source={{ uri: image }} style={styles.image} />
            ) : (
                <View style={[styles.initialsWrap, { backgroundColor }]}>
                    <Text style={[styles.initials, { color: textColor, fontSize: size * 0.42 }]}>{initials}</Text>
                </View>
            )}
            {online && (
                <View
                    style={[
                        styles.onlineDot,
                        {
                            backgroundColor: onlineColor,
                            borderColor: onlineBorderColor,
                            width: size * 0.22,
                            height: size * 0.22,
                            borderRadius: size * 0.11,
                        },
                    ]}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    initialsWrap: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    initials: {
        fontWeight: '500',
    },
    shadow: {
        shadowColor: '#BFDBFE',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.9,
        shadowRadius: 6,
        elevation: 3,
    },
    onlineDot: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        borderWidth: 2,
    },
});

export default ChatAvatar;
