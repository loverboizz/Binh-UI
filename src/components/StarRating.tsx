import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Star } from 'lucide-react-native';

type StarRatingProps = {
    rating: number;
    size?: number;
    color?: string;
    max?: number;
};

const StarRating = ({ rating, size = 12, color = '#F5A623', max = 5 }: StarRatingProps) => {
    return (
        <View style={styles.row}>
            {Array.from({ length: max }).map((_, index) => {
                const filled = index < rating;
                return (
                    <Star
                        key={`star-${index}`}
                        size={size}
                        color={color}
                        fill={filled ? color : 'transparent'}
                    />
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: 2,
    },
});

export default StarRating;
