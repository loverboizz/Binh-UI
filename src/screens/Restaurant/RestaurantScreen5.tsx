import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Store, X } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

const RestaurantScreen5 = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                    <X size={16} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Thanh toan</Text>
                <View style={styles.headerSpacer} />
            </View>

            <View style={styles.centerBlock}>
                <View style={styles.storeIcon}>
                    <Store size={20} color={Colors.primary} />
                </View>
                <Text style={styles.billLabel}>HOA DON TAI BAN</Text>
                <Text style={styles.restaurantName}>Le Corto Restaurant</Text>
                <Text style={styles.amountLabel}>Nhap so tien can thanh toan</Text>
                <Text style={styles.amount}>1.250.000 d</Text>
                <View style={styles.amountUnderline} />
            </View>

            <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => navigation.navigate('RestaurantScreen6' as never)}
            >
                <Text style={styles.primaryButtonText}>Thanh toan</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 10,
        justifyContent: 'space-between',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
    },
    headerSpacer: {
        width: 36,
    },
    centerBlock: {
        alignItems: 'center',
        marginTop: 20,
    },
    storeIcon: {
        width: 56,
        height: 56,
        borderRadius: 18,
        backgroundColor: Colors.blueLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    billLabel: {
        marginTop: 14,
        fontSize: 10,
        color: Colors.textSecondary,
        letterSpacing: 1,
    },
    restaurantName: {
        marginTop: 6,
        fontSize: 18,
        fontWeight: '700',
        color: Colors.primary,
    },
    amountLabel: {
        marginTop: 14,
        fontSize: 12,
        color: Colors.textSecondary,
    },
    amount: {
        marginTop: 8,
        fontSize: 32,
        fontWeight: '700',
        color: Colors.primary,
    },
    amountUnderline: {
        marginTop: 6,
        width: 180,
        height: 2,
        backgroundColor: Colors.primary,
        borderRadius: 2,
    },
    primaryButton: {
        marginBottom: 36,
        backgroundColor: Colors.primary,
        borderRadius: 18,
        paddingVertical: 14,
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 4,
    },
    primaryButtonText: {
        color: Colors.white,
        fontWeight: '600',
    },
});

export default RestaurantScreen5;