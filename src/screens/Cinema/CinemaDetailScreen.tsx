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
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, Download, Plus, Share2, Play } from 'lucide-react-native';
import IconCircleButton from '../../components/IconCircleButton';

const heroImage = 'https://www.figma.com/api/mcp/asset/d99da17d-3104-4c7a-978e-3430f42f6be6';
const cast1 = 'https://www.figma.com/api/mcp/asset/a5accf41-510c-4c40-90c3-0e4d56392eee';
const cast2 = 'https://www.figma.com/api/mcp/asset/5f106f0d-5eb0-4a7b-8332-e1d7e3238a80';
const cast3 = 'https://www.figma.com/api/mcp/asset/a4f36af2-0248-4942-8b05-66ecefb42ecb';
const cast4 = 'https://www.figma.com/api/mcp/asset/2a672f88-aa06-4369-a05c-71e422b866dd';

const CinemaDetailScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.heroWrapper}>
                    <ImageBackground source={{ uri: heroImage }} style={styles.heroImage}>
                        <View style={styles.heroOverlay} />
                        <View style={styles.heroBottomShade} />
                        <View style={styles.heroTopBar}>
                            <View style={styles.statusRow}>
                                <Text style={styles.statusTime}>09:41</Text>
                                <View style={styles.statusIcons}>
                                    <Text style={styles.statusIcon}>Signal</Text>
                                    <Text style={styles.statusIcon}>WiFi</Text>
                                    <Text style={styles.statusIcon}>Battery</Text>
                                </View>
                            </View>
                            <View style={styles.heroControls}>
                                <IconCircleButton onPress={() => navigation.goBack()}>
                                    <ChevronLeft size={18} color="#FFFFFF" />
                                </IconCircleButton>
                                <IconCircleButton>
                                    <Share2 size={18} color="#FFFFFF" />
                                </IconCircleButton>
                            </View>
                        </View>
                        <View style={styles.heroContent}>
                            <Text style={styles.heroTitle}>THE VOYAGE</Text>
                            <View style={styles.heroMetaRow}>
                                <Text style={styles.matchText}>98% Match</Text>
                                <Text style={styles.metaText}>2024</Text>
                                <View style={styles.ageBadge}>
                                    <Text style={styles.ageText}>16+</Text>
                                </View>
                                <Text style={styles.metaText}>2h 15m</Text>
                            </View>
                            <View style={styles.heroButtons}>
                                <TouchableOpacity
                                    style={styles.playButton}
                                    activeOpacity={0.85}
                                    onPress={() => navigation.navigate('WatchFilm' as never)}
                                >
                                    <Play size={16} color="#000000" fill="#000000" />
                                    <Text style={styles.playButtonText}>Xem Phim</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.iconButton} activeOpacity={0.85}>
                                    <Download size={16} color="#FFFFFF" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.iconButton} activeOpacity={0.85}>
                                    <Plus size={16} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </ImageBackground>
                </View>

                <View style={styles.body}>
                    <Text style={styles.description}>
                        Bị mắc kẹt trên một hành tinh khắc nghiệt, đội thám hiểm phải tìm cách sinh tồn và sửa chữa
                        con tàu không gian trước khi cơn bão Mặt Trời càn quét mọi thứ. Sự sống còn phụ thuộc vào
                        một quyết định sinh tử.
                    </Text>

                    <Text style={styles.sectionTitle}>Dàn diễn viên</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.castRow}>
                        <CastAvatar image={cast1} initials="JD" name="John Doe" textColor="#000" />
                        <CastAvatar image={cast2} initials="EW" name="Emma W." textColor="#FFFFFF" />
                        <CastAvatar image={cast3} initials="LN" name="Liam N." textColor="#000" />
                        <CastAvatar image={cast4} initials="ZK" name="Zoe K." textColor="#FFFFFF" />
                    </ScrollView>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

type CastAvatarProps = {
    image: string;
    initials: string;
    name: string;
    textColor: string;
};

const CastAvatar = ({ image, initials, name, textColor }: CastAvatarProps) => {
    return (
        <View style={styles.castItem}>
            <View style={styles.castOuter}>
                <Image source={{ uri: image }} style={styles.castImage} />
                <Text style={[styles.castInitials, { color: textColor }]}>{initials}</Text>
            </View>
            <Text style={styles.castName}>{name}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#0F1014',
    },
    container: {
        paddingBottom: 40,
    },
    heroWrapper: {
        height: 450,
        width: '100%',
    },
    heroImage: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(15,16,20,0.2)',
    },
    heroBottomShade: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 200,
        backgroundColor: 'rgba(15,16,20,0.9)',
    },
    heroTopBar: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 6,
    },
    statusTime: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    statusIcons: {
        flexDirection: 'row',
        gap: 8,
    },
    statusIcon: {
        color: '#FFFFFF',
        fontSize: 12,
    },
    heroControls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 8,
    },
    heroContent: {
        paddingHorizontal: 20,
        paddingBottom: 24,
        gap: 12,
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: '900',
        color: '#FFFFFF',
        textAlign: 'center',
        letterSpacing: 1,
    },
    heroMetaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
    },
    matchText: {
        color: '#22C55E',
        fontSize: 12,
        fontWeight: '600',
    },
    metaText: {
        color: '#D1D5DB',
        fontSize: 12,
        fontWeight: '600',
    },
    ageBadge: {
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    ageText: {
        color: '#D1D5DB',
        fontSize: 10,
        fontWeight: '600',
    },
    heroButtons: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },
    playButton: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        height: 46,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    playButtonText: {
        color: '#000000',
        fontSize: 15,
        fontWeight: '700',
    },
    iconButton: {
        width: 48,
        height: 46,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    body: {
        paddingHorizontal: 20,
        paddingTop: 16,
        gap: 12,
    },
    description: {
        color: '#D1D5DB',
        fontSize: 13,
        lineHeight: 21,
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
        marginTop: 8,
    },
    castRow: {
        paddingTop: 8,
        paddingBottom: 12,
        gap: 16,
    },
    castItem: {
        alignItems: 'center',
        width: 64,
    },
    castOuter: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#1F2937',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    castImage: {
        width: 56,
        height: 56,
        borderRadius: 28,
        position: 'absolute',
    },
    castInitials: {
        fontSize: 24,
        fontWeight: '500',
    },
    castName: {
        marginTop: 6,
        fontSize: 10,
        color: '#9CA3AF',
        textAlign: 'center',
    },
});

export default CinemaDetailScreen;
