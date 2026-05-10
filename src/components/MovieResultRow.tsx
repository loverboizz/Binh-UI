import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Play } from 'lucide-react-native';

type MovieResultRowProps = {
    title: string;
    subtitle: string;
    image: string;
    duration?: string;
};

const MovieResultRow = ({ title, subtitle, image, duration }: MovieResultRowProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.thumbnailWrap}>
                <Image source={{ uri: image }} style={styles.thumbnail} />
                {duration ? (
                    <View style={styles.durationBadge}>
                        <Text style={styles.durationText}>{duration}</Text>
                    </View>
                ) : null}
            </View>
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
                <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            <View style={styles.playButton}>
                <Play size={10} color="#FFFFFF" fill="#FFFFFF" />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    thumbnailWrap: {
        width: 110,
        height: 65,
        borderRadius: 8,
        overflow: 'hidden',
        backgroundColor: '#1F2937',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
    },
    durationBadge: {
        position: 'absolute',
        right: 6,
        bottom: 4,
        backgroundColor: 'rgba(0,0,0,0.8)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    durationText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '700',
    },
    info: {
        flex: 1,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    subtitle: {
        color: '#9CA3AF',
        fontSize: 12,
        marginTop: 2,
    },
    playButton: {
        width: 32,
        height: 32,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#4B5563',
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default MovieResultRow;
