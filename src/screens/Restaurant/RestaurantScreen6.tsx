import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

const RestaurantScreen6 = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <View style={styles.checkWrap}>
                    <Check size={24} color={Colors.white} />
                </View>
                <Text style={styles.title}>Giao dich thanh cong!</Text>
                <Text style={styles.subtitle}>Thanh toan hoan tat vao 09:42</Text>
                <Text style={styles.amount}>1.250.000d</Text>
                <View style={styles.divider} />
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Noi nhan</Text>
                    <Text style={styles.detailValue}>Le Corto Restaurant</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Phuong thuc</Text>
                    <Text style={styles.detailValue}>Apple Pay (** 4242)</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Ma giao dich</Text>
                    <Text style={styles.detailValue}>#VN9821XA</Text>
                </View>
            </View>

            <TouchableOpacity style={styles.homeButton} onPress={() => navigation.navigate('MainTabs' as never)}>
                <Text style={styles.homeButtonText}>Ve trang chu</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.primary,
        paddingHorizontal: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: '100%',
        backgroundColor: Colors.white,
        borderRadius: 28,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 5,
    },
    checkWrap: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: '#22C55E',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -52,
        marginBottom: 10,
        shadowColor: '#22C55E',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
        textAlign: 'center',
    },
    subtitle: {
        marginTop: 6,
        fontSize: 11,
        color: Colors.textSecondary,
    },
    amount: {
        marginTop: 16,
        fontSize: 24,
        fontWeight: '700',
        color: Colors.primary,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 16,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 10,
    },
    detailLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    detailValue: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.text,
    },
    homeButton: {
        marginTop: 24,
        width: '100%',
        backgroundColor: Colors.white,
        borderRadius: 20,
        paddingVertical: 14,
        alignItems: 'center',
    },
    homeButtonText: {
        color: Colors.primary,
        fontWeight: '700',
    },
});

export default RestaurantScreen6;