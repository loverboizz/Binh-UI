import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Download, Play } from 'lucide-react-native';

type EpisodeRowProps = {
    title: string;
    duration: string;
    image: string;
    active?: boolean;
};

const EpisodeRow = ({ title, duration, image, active = false }: EpisodeRowProps) => {
    return (
        <View style={[styles.container, active && styles.activeContainer]}>
            <View style={styles.thumbnailWrap}>
                <Image source={{ uri: image }} style={styles.thumbnail} />
                {active && (
                    <View style={styles.playOverlay}>
                        <Play size={16} color="#FFFFFF" fill="#FFFFFF" />
                    </View>
                )}
            </View>
            <View style={styles.info}>
                <Text style={[styles.title, active ? styles.activeTitle : styles.inactiveTitle]}>{title}</Text>
                <Text style={[styles.duration, active ? styles.activeDuration : styles.inactiveDuration]}>{duration}</Text>
            </View>
            {!active && (
                <View style={styles.download}>
                    <Download size={16} color="#6B7280" />
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        padding: 12,
        borderRadius: 12,
    },
    activeContainer: {
        backgroundColor: 'rgba(31,41,55,0.5)',
        borderWidth: 1,
        borderColor: '#374151',
    },
    thumbnailWrap: {
        width: 112,
        height: 64,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#1F2937',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    playOverlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    info: {
        flex: 1,
    },
    title: {
        fontSize: 14,
        fontWeight: '700',
    },
    activeTitle: {
        color: '#FFFFFF',
    },
    inactiveTitle: {
        color: '#D1D5DB',
    },
    duration: {
        fontSize: 11,
    },
    activeDuration: {
        color: '#9CA3AF',
    },
    inactiveDuration: {
        color: '#6B7280',
    },
    download: {
        paddingHorizontal: 8,
    },
});

export default EpisodeRow;
