import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type CategoryChipProps = {
    label: string;
    active?: boolean;
    onPress?: () => void;
};

const CategoryChip = ({ label, active = false, onPress }: CategoryChipProps) => {
    return (
        <TouchableOpacity
            style={[styles.chip, active ? styles.activeChip : styles.inactiveChip]}
            onPress={onPress}
            activeOpacity={0.85}
        >
            <Text style={[styles.text, active ? styles.activeText : styles.inactiveText]}>{label}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 13,
        paddingVertical: 7,
        borderRadius: 999,
        borderWidth: 1,
    },
    activeChip: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF',
    },
    inactiveChip: {
        backgroundColor: '#1F2937',
        borderColor: '#374151',
    },
    text: {
        fontSize: 12,
        fontWeight: '600',
    },
    activeText: {
        color: '#000000',
    },
    inactiveText: {
        color: '#FFFFFF',
    },
});

export default CategoryChip;
