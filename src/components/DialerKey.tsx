import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DialerKeyProps = {
    value: string;
    letters?: string;
    onPress?: () => void;
};

const DialerKey = ({ value, letters, onPress }: DialerKeyProps) => {
    return (
        <TouchableOpacity style={styles.key} onPress={onPress} activeOpacity={0.8}>
            <Text style={styles.value}>{value}</Text>
            {letters ? <Text style={styles.letters}>{letters}</Text> : null}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    key: {
        width: 80,
        height: 80,
        borderRadius: 999,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    value: {
        fontSize: 30,
        fontWeight: '500',
        color: '#1E293B',
    },
    letters: {
        marginTop: -2,
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
        letterSpacing: 1,
    },
});

export default DialerKey;
