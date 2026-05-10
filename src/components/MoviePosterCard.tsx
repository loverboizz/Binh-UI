import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import StarRating from './StarRating';

type MoviePosterCardProps = {
    title: string;
    image: string;
    rating: number;
    width?: number;
    height?: number;
    onPress?: () => void;
};

const MoviePosterCard = ({
    title,
    image,
    rating,
    width = 139,
    height = 196,
    onPress,
}: MoviePosterCardProps) => {
    return (
        <TouchableOpacity style={[styles.card, { width }]} activeOpacity={0.8} onPress={onPress}>
            <Image source={{ uri: image }} style={[styles.image, { width, height }]} />
            <Text style={styles.title}>{title}</Text>
            <View style={styles.rating}>
                <StarRating rating={rating} size={14} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        gap: 6,
    },
    image: {
        borderRadius: 12,
        backgroundColor: '#2B2B2B',
    },
    title: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    rating: {
        marginTop: 2,
    },
});

export default MoviePosterCard;
