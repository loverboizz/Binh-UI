import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { X } from 'lucide-react-native';

type SeatLegendItemProps = {
    label: string;
    variant: 'booked' | 'available' | 'selected';
};

const SeatLegendItem = ({ label, variant }: SeatLegendItemProps) => {
    const boxStyle = [styles.box, styles[variant]];

    return (
        <View style={styles.container}>
            <View style={boxStyle}>
                {variant === 'booked' ? <X size={10} color="#FFFFFF" /> : null}
            </View>
            <Text style={[styles.label, variant === 'selected' && styles.labelActive]}>{label}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    box: {
        width: 16,
        height: 16,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    booked: {
        backgroundColor: '#E2E8F0',
    },
    available: {
        borderWidth: 1,
        borderColor: '#CBD5E1',
        backgroundColor: '#FFFFFF',
    },
    selected: {
        backgroundColor: '#2563EB',
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: '#475569',
    },
    labelActive: {
        color: '#2563EB',
    },
});

export default SeatLegendItem;
