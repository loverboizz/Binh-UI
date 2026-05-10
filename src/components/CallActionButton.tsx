import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CallActionButtonProps = {
    label: string;
    icon: React.ReactNode;
    backgroundColor: string;
    textColor?: string;
    onPress?: () => void;
};

const CallActionButton = ({ label, icon, backgroundColor, textColor = '#CBD5E1', onPress }: CallActionButtonProps) => {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
            <View style={[styles.circle, { backgroundColor }]}>{icon}</View>
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: 12,
    },
    circle: {
        width: 80,
        height: 80,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 0.7,
    },
});

export default CallActionButton;
