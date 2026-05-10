import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import {
    Bookmark,
    ChevronDown,
    Coffee,
    Fish,
    Martini,
    MapPin,
    Search,
    Star,
    Utensils,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

const RestaurantScreen1 = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.headerRow}>
                    <View>
                        <Text style={styles.headerLabel}>VI TRI HIEN TAI</Text>
                        <View style={styles.locationRow}>
                            <Text style={styles.locationText}>Quan 1, TP.HCM</Text>
                            <ChevronDown size={16} color={Colors.textSecondary} />
                        </View>
                    </View>
                    <TouchableOpacity style={styles.circleButton}>
                        <Bookmark size={18} color={Colors.primary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.searchRow}>
                    <Search size={18} color={Colors.textSecondary} />
                    <TextInput
                        placeholder="Tim kiem nha hang cao cap..."
                        placeholderTextColor={Colors.textSecondary}
                        style={styles.searchInput}
                    />
                </View>

                <View style={styles.categoryRow}>
                    <CategoryItem icon={<Utensils size={18} color={Colors.white} />} label="Fine Dining" active />
                    <CategoryItem icon={<Martini size={18} color={Colors.primary} />} label="Lounge" />
                    <CategoryItem icon={<Coffee size={18} color={Colors.primary} />} label="Cafe VIP" />
                    <CategoryItem icon={<Fish size={18} color={Colors.primary} />} label="Hai san" />
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>De xuat thuong hang</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>Xem tat ca</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.card}
                    onPress={() => navigation.navigate('RestaurantScreen2' as never)}
                >
                    <Image
                        source={{
                            uri:
                                'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
                        }}
                        style={styles.cardImage}
                    />
                    <View style={styles.ratingPill}>
                        <Star size={12} color="#FACC15" />
                        <Text style={styles.ratingText}>4.9</Text>
                    </View>
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle}>Le Corto Restaurant</Text>
                        <Text style={styles.cardSubtitle}>Phap - Au - Khong gian sang trong</Text>
                        <View style={styles.cardTags}>
                            <View style={styles.tag}>
                                <MapPin size={12} color={Colors.primary} />
                                <Text style={styles.tagText}>Cach 1.2 km</Text>
                            </View>
                            <View style={[styles.tag, styles.tagSolid]}>
                                <Text style={[styles.tagText, styles.tagSolidText]}>Co ho tro thanh toan</Text>
                            </View>
                        </View>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const CategoryItem = ({ icon, label, active = false }: any) => (
    <View style={styles.categoryItem}>
        <View style={[styles.categoryIcon, active ? styles.categoryIconActive : styles.categoryIconIdle]}>
            {icon}
        </View>
        <Text style={[styles.categoryLabel, active && styles.categoryLabelActive]}>{label}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLabel: {
        fontSize: 11,
        color: Colors.textSecondary,
        letterSpacing: 1,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 6,
    },
    locationText: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    circleButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    searchRow: {
        marginTop: 16,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 16,
        gap: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 13,
        color: Colors.text,
    },
    categoryRow: {
        marginTop: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    categoryItem: {
        alignItems: 'center',
        width: '23%',
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    categoryIconActive: {
        backgroundColor: Colors.primary,
    },
    categoryIconIdle: {
        backgroundColor: Colors.blueLight,
    },
    categoryLabel: {
        fontSize: 11,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    categoryLabelActive: {
        color: Colors.text,
        fontWeight: '600',
    },
    sectionHeader: {
        marginTop: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.text,
    },
    seeAll: {
        fontSize: 12,
        color: Colors.primary,
        fontWeight: '600',
    },
    card: {
        marginTop: 16,
        backgroundColor: Colors.white,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    cardImage: {
        width: '100%',
        height: 170,
    },
    ratingPill: {
        position: 'absolute',
        right: 14,
        top: 14,
        backgroundColor: Colors.white,
        borderRadius: 12,
        paddingHorizontal: 8,
        paddingVertical: 4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '700',
        color: Colors.text,
    },
    cardBody: {
        padding: 16,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    cardSubtitle: {
        marginTop: 6,
        fontSize: 12,
        color: Colors.textSecondary,
    },
    cardTags: {
        marginTop: 12,
        flexDirection: 'row',
        gap: 8,
        flexWrap: 'wrap',
    },
    tag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: Colors.blueLight,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    tagText: {
        fontSize: 11,
        color: Colors.primary,
        fontWeight: '600',
    },
    tagSolid: {
        backgroundColor: '#E9F0FF',
    },
    tagSolidText: {
        color: Colors.primary,
    },
});

export default RestaurantScreen1;