import React from 'react';
import { StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

type IconCircleButtonProps = {
    size?: number;
    backgroundColor?: string;
    onPress?: () => void;
    style?: ViewStyle;
    children: React.ReactNode;
};

const IconCircleButton = ({
    size = 40,
    backgroundColor = 'rgba(0,0,0,0.4)',
    onPress,
    style,
    children,
}: IconCircleButtonProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[styles.button, { width: size, height: size, borderRadius: size / 2, backgroundColor }, style]}
        >
            {children}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default IconCircleButton;
