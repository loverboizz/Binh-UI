import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Phone } from 'lucide-react-native';
import DialerKey from '../../components/DialerKey';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';

const DialerScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.displayWrap}>
                <Text style={styles.displayNumber}>090 123</Text>
            </View>

            <View style={styles.keypad}>
                <View style={styles.row}>
                    <DialerKey value="1" />
                    <DialerKey value="2" letters="ABC" />
                    <DialerKey value="3" letters="DEF" />
                </View>
                <View style={styles.row}>
                    <DialerKey value="4" letters="GHI" />
                    <DialerKey value="5" letters="JKL" />
                    <DialerKey value="6" letters="MNO" />
                </View>
                <View style={styles.row}>
                    <DialerKey value="7" letters="PQRS" />
                    <DialerKey value="8" letters="TUV" />
                    <DialerKey value="9" letters="WXYZ" />
                </View>
                <View style={styles.row}>
                    <View style={styles.keySpacer} />
                    <DialerKey value="*" />
                    <View style={styles.keySpacer} />
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.callButton}
                    onPress={() => navigation.navigate('ActiveCall' as never)}
                >
                    <Phone size={26} color={Colors.white} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 28,
    },
    displayWrap: {
        marginTop: 48,
        alignItems: 'center',
    },
    displayNumber: {
        fontSize: 28,
        fontWeight: '500',
        color: '#1E293B',
        letterSpacing: 4,
    },
    keypad: {
        marginTop: 30,
        gap: 20,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    keySpacer: {
        width: 80,
        height: 80,
    },
    footer: {
        marginTop: 'auto',
        alignItems: 'center',
        paddingBottom: 32,
    },
    callButton: {
        width: 72,
        height: 72,
        borderRadius: 999,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
});

export default DialerScreen;
