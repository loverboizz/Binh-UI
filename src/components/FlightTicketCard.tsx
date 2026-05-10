import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Plane } from 'lucide-react-native';

type FlightTicketCardProps = {
    airline: string;
    price: string;
    departTime: string;
    departCode: string;
    arriveTime: string;
    arriveCode: string;
    duration: string;
    accentColor?: string;
    iconBackground?: string;
};

const FlightTicketCard = ({
    airline,
    price,
    departTime,
    departCode,
    arriveTime,
    arriveCode,
    duration,
    accentColor = '#2563EB',
    iconBackground = '#EFF6FF',
}: FlightTicketCardProps) => {
    return (
        <View style={styles.card}>
            <View style={styles.rowBetween}>
                <View style={styles.airlineRow}>
                    <View style={[styles.iconBadge, { backgroundColor: iconBackground }]}>
                        <Plane size={12} color={accentColor} />
                    </View>
                    <Text style={styles.airline}>{airline}</Text>
                </View>
                <Text style={[styles.price, { color: accentColor }]}>{price}</Text>
            </View>
            <View style={styles.timesRow}>
                <View style={styles.timeCol}>
                    <Text style={styles.time}>{departTime}</Text>
                    <Text style={styles.code}>{departCode}</Text>
                </View>
                <View style={styles.durationCol}>
                    <Text style={styles.duration}>{duration}</Text>
                    <View style={styles.line}>
                        <View style={styles.lineIcon}>
                            <Plane size={12} color="#3B82F6" />
                        </View>
                    </View>
                </View>
                <View style={styles.timeCol}>
                    <Text style={styles.time}>{arriveTime}</Text>
                    <Text style={styles.code}>{arriveCode}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        padding: 20,
        gap: 24,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    rowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    airlineRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    iconBadge: {
        width: 28,
        height: 32,
        borderRadius: 999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    airline: {
        fontSize: 16,
        fontWeight: '800',
        color: '#0F172A',
    },
    price: {
        fontSize: 20,
        fontWeight: '800',
    },
    timesRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    timeCol: {
        alignItems: 'center',
        gap: 4,
    },
    time: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0F172A',
    },
    code: {
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
    },
    durationCol: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    duration: {
        fontSize: 11,
        fontWeight: '700',
        color: '#94A3B8',
        textAlign: 'center',
    },
    line: {
        marginTop: 6,
        height: 2,
        width: '100%',
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    lineIcon: {
        width: 24,
        height: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default FlightTicketCard;
