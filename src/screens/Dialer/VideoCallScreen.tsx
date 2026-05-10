import React from 'react';
import { Image, ImageBackground, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraOff, MicOff, PhoneOff, RefreshCcw } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import { useNavigation } from '@react-navigation/native';

const VideoCallScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80' }}
                style={styles.background}
            >
                <View style={styles.overlay} />

                <View style={styles.topRow}>
                    <View style={styles.timerChip}>
                        <View style={styles.dot} />
                        <Text style={styles.timerText}>05:12</Text>
                    </View>
                    <Image
                        source={{
                            uri:
                                'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=80',
                        }}
                        style={styles.preview}
                    />
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.actionButton}>
                        <RefreshCcw size={20} color={Colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <MicOff size={20} color={Colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.endButton} onPress={() => navigation.goBack()}>
                        <PhoneOff size={22} color={Colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <CameraOff size={20} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0F172A',
    },
    background: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 8,
        paddingBottom: 32,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 1,
    },
    timerChip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: 'rgba(15,23,42,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#EF4444',
    },
    timerText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    preview: {
        width: 86,
        height: 118,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: '#F8FAFC',
    },
    footer: {
        marginTop: 'auto',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 1,
    },
    actionButton: {
        width: 56,
        height: 56,
        borderRadius: 999,
        backgroundColor: 'rgba(255,255,255,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    endButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#EF4444',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#EF4444',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
});

export default VideoCallScreen;
