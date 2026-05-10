import React from 'react';
import {
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { ArrowLeft, Navigation2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

const RestaurantScreen3 = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={{
                    uri:
                        'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
                }}
                style={styles.map}
            >
                <View style={styles.topRow}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                        <ArrowLeft size={18} color={Colors.text} />
                    </TouchableOpacity>
                    <View style={styles.destinationCard}>
                        <View style={styles.dotRow}>
                            <View style={[styles.dot, styles.dotBlue]} />
                            <Text style={styles.destinationText}>Vi tri cua ban</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.dotRow}>
                            <View style={[styles.dot, styles.dotRed]} />
                            <Text style={styles.destinationText}>Le Corto Restaurant</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.bottomSheet}>
                    <View>
                        <Text style={styles.time}>5 phut</Text>
                        <Text style={styles.distance}>1.2 km - Den noi luc 09:46</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.startButton}
                        onPress={() => navigation.navigate('RestaurantScreen6' as never)}
                    >
                        <Text style={styles.startButtonText}>Bat dau di chuyen</Text>
                        <Navigation2 size={18} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    map: {
        flex: 1,
        padding: 20,
        justifyContent: 'space-between',
    },
    topRow: {
        gap: 14,
    },
    iconButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: 8,
        elevation: 4,
    },
    destinationCard: {
        backgroundColor: Colors.white,
        borderRadius: 18,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    dotRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    dotBlue: {
        backgroundColor: '#2563EB',
    },
    dotRed: {
        backgroundColor: '#EF4444',
    },
    destinationText: {
        fontSize: 12,
        color: Colors.text,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 10,
    },
    bottomSheet: {
        backgroundColor: Colors.white,
        borderRadius: 24,
        padding: 20,
        gap: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    time: {
        fontSize: 26,
        fontWeight: '700',
        color: Colors.primary,
    },
    distance: {
        marginTop: 4,
        fontSize: 12,
        color: Colors.textSecondary,
    },
    startButton: {
        backgroundColor: Colors.primary,
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    startButtonText: {
        color: Colors.white,
        fontWeight: '600',
    },
});

export default RestaurantScreen3;