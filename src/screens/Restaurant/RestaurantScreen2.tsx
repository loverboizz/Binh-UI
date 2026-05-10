import React from 'react';
import {
    Image,
    ImageBackground,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { ArrowLeft, Clock, Heart, MapPin, Phone } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/colors';

const RestaurantScreen2 = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ImageBackground
                    source={{
                        uri:
                            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
                    }}
                    style={styles.hero}
                >
                    <View style={styles.heroTop}>
                        <TouchableOpacity style={styles.heroIcon} onPress={() => navigation.goBack()}>
                            <ArrowLeft size={18} color={Colors.text} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.heroIcon}>
                            <Heart size={18} color={Colors.primary} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.heroTextWrap}>
                        <Text style={styles.heroTitle}>Le Corto Restaurant</Text>
                        <View style={styles.heroMeta}>
                            <Text style={styles.heroRating}>4.9</Text>
                            <Text style={styles.heroDot}>•</Text>
                            <Text style={styles.heroMetaText}>Am thuc Phap</Text>
                            <Text style={styles.heroDot}>•</Text>
                            <Text style={styles.heroOpen}>Dang mo cua</Text>
                        </View>
                    </View>
                </ImageBackground>

                <View style={styles.sheet}>
                    <View style={styles.infoRow}>
                        <InfoCard icon={<MapPin size={18} color={Colors.primary} />} label="1.2 km" />
                        <InfoCard icon={<Clock size={18} color={Colors.primary} />} label="10:00 - 23:00" />
                        <InfoCard icon={<Phone size={18} color={Colors.primary} />} label="Lien he" />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Gioi thieu</Text>
                        <Text style={styles.sectionText}>
                            Trai nghiem khong gian am thuc Phap thuong hang giua long Sai Gon. Noi hoi tu
                            cua nhung nguyen lieu tuoi ngon nhat cung ban tay tai hoa cua bep truong 5 sao.
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Khong gian</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
                            <Image
                                source={{
                                    uri:
                                        'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80',
                                }}
                                style={styles.galleryImage}
                            />
                            <Image
                                source={{
                                    uri:
                                        'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=600&q=80',
                                }}
                                style={styles.galleryImage}
                            />
                            <Image
                                source={{
                                    uri:
                                        'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80',
                                }}
                                style={styles.galleryImage}
                            />
                        </ScrollView>
                    </View>

                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            style={styles.outlineButton}
                            onPress={() => navigation.navigate('RestaurantScreen3' as never)}
                        >
                            <Text style={styles.outlineButtonText}>Duong di</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={() => navigation.navigate('RestaurantScreen4' as never)}
                        >
                            <Text style={styles.primaryButtonText}>Thanh Toan</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const InfoCard = ({ icon, label }: any) => (
    <View style={styles.infoCard}>
        {icon}
        <Text style={styles.infoText}>{label}</Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    hero: {
        height: 300,
        justifyContent: 'space-between',
        padding: 20,
    },
    heroTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    heroIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroTextWrap: {
        marginBottom: 12,
    },
    heroTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: Colors.white,
    },
    heroMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
        gap: 6,
    },
    heroRating: {
        color: '#FACC15',
        fontWeight: '700',
        fontSize: 12,
    },
    heroDot: {
        color: Colors.white,
    },
    heroMetaText: {
        color: Colors.white,
        fontSize: 12,
    },
    heroOpen: {
        color: '#22C55E',
        fontSize: 12,
        fontWeight: '600',
    },
    sheet: {
        backgroundColor: Colors.white,
        marginTop: -24,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        padding: 20,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F5F7FB',
        padding: 12,
        borderRadius: 16,
    },
    infoCard: {
        alignItems: 'center',
        flex: 1,
        gap: 6,
    },
    infoText: {
        fontSize: 11,
        color: Colors.text,
        fontWeight: '600',
    },
    section: {
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.text,
    },
    sectionText: {
        marginTop: 8,
        fontSize: 12,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
    gallery: {
        marginTop: 12,
    },
    galleryImage: {
        width: 92,
        height: 92,
        borderRadius: 16,
        marginRight: 12,
    },
    actionRow: {
        marginTop: 22,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    outlineButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E5EDFF',
        alignItems: 'center',
    },
    outlineButtonText: {
        color: Colors.primary,
        fontWeight: '600',
    },
    primaryButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 18,
        backgroundColor: Colors.primary,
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

export default RestaurantScreen2;