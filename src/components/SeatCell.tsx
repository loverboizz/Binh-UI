import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check, X } from 'lucide-react-native';

type SeatCellProps = {
    state: 'available' | 'booked' | 'selected';
    size?: number;
    rounded?: number;
};

const SeatCell = ({ state, size = 48, rounded = 12 }: SeatCellProps) => {
    return (
        <View style={[styles.base, { width: size, height: size, borderRadius: rounded }, styles[state]]}>
            {state === 'selected' ? <Check size={16} color="#FFFFFF" /> : null}
            {state === 'booked' ? <X size={12} color="#FFFFFF" /> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    available: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#E2E8F0',
    },
    booked: {
        backgroundColor: '#E2E8F0',
    },
    selected: {
        backgroundColor: '#2563EB',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 4,
    },
});

export default SeatCell;
