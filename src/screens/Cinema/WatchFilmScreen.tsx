import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { ChevronDown, Captions, Settings, RotateCcw, RotateCw, Pause, Maximize2 } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import EpisodeRow from '../../components/EpisodeRow';

const videoFrame = 'https://www.figma.com/api/mcp/asset/a2096ea7-56eb-4f0c-8824-6a29156ff19a';
const episode1 = 'https://www.figma.com/api/mcp/asset/cbee723e-6a3c-455c-915f-0ddc43105d32';
const episode2 = 'https://www.figma.com/api/mcp/asset/cb92100e-b52a-46db-9276-666dda7cb0bf';
const episode3 = 'https://www.figma.com/api/mcp/asset/62965668-4055-4ce1-9ea8-0dcfb01f3cb4';

const WatchFilmScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.videoWrapper}>
                    <Image source={{ uri: videoFrame }} style={styles.videoImage} />
                    <View style={styles.videoOverlay}>
                        <View style={styles.videoTopRow}>
                            <TouchableOpacity onPress={() => navigation.goBack()}>
                                <ChevronDown size={18} color="#FFFFFF" />
                            </TouchableOpacity>
                            <View style={styles.videoTopActions}>
                                <Captions size={18} color="#FFFFFF" />
                                <Settings size={18} color="#FFFFFF" />
                            </View>
                        </View>
                        <View style={styles.videoControls}>
                            <RotateCcw size={20} color="#FFFFFF" />
                            <View style={styles.pauseButton}>
                                <Pause size={24} color="#FFFFFF" fill="#FFFFFF" />
                            </View>
                            <RotateCw size={20} color="#FFFFFF" />
                        </View>
                        <View style={styles.timeline}>
                            <View style={styles.timelineRow}>
                                <Text style={styles.timelineText}>45:20</Text>
                                <Text style={styles.timelineText}>-1:29:40</Text>
                            </View>
                            <View style={styles.progressTrack}>
                                <View style={styles.progressFill} />
                                <View style={styles.progressThumb} />
                            </View>
                            <View style={styles.timelineRow}>
                                <Text style={styles.trackTitle}>THE VOYAGE</Text>
                                <TouchableOpacity>
                                    <Maximize2 size={12} color="#FFFFFF" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.body}>
                    <Text style={styles.title}>The Voyage</Text>
                    <Text style={styles.subtitle}>Tập 1: Mắc kẹt • 2024</Text>

                    <View style={styles.tabRow}>
                        <View style={styles.activeTab}>
                            <Text style={styles.activeTabText}>Episodes</Text>
                        </View>
                        <TouchableOpacity onPress={() => navigation.navigate('MoreLikeThis' as never)}>
                            <Text style={styles.inactiveTabText}>More Like This</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.episodeList}>
                        <EpisodeRow title="1. Mắc kẹt" duration="45m" image={episode1} active />
                        <EpisodeRow title="2. Cơn bão đen" duration="52m" image={episode2} />
                        <EpisodeRow title="3. Hy vọng" duration="48m" image={episode3} />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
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
    videoWrapper: {
        height: 250,
        backgroundColor: '#000000',
    },
    videoImage: {
        width: '100%',
        height: '100%',
        opacity: 0.6,
    },
    videoOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    videoTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    videoTopActions: {
        flexDirection: 'row',
        gap: 16,
    },
    videoControls: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
    },
    pauseButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    timeline: {
        gap: 8,
    },
    timelineRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    timelineText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '500',
    },
    progressTrack: {
        height: 4,
        backgroundColor: '#4B5563',
        borderRadius: 999,
        position: 'relative',
    },
    progressFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '33%',
        backgroundColor: '#DC2626',
        borderRadius: 999,
    },
    progressThumb: {
        position: 'absolute',
        left: '32%',
        top: -4,
        width: 12,
        height: 12,
        borderRadius: 999,
        backgroundColor: '#DC2626',
    },
    trackTitle: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    body: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        gap: 4,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '700',
    },
    subtitle: {
        color: '#9CA3AF',
        fontSize: 12,
        marginBottom: 16,
    },
    tabRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        borderBottomWidth: 1,
        borderBottomColor: '#1F2937',
        marginBottom: 12,
    },
    activeTab: {
        paddingBottom: 12,
        paddingRight: 24,
        borderBottomWidth: 2,
        borderBottomColor: '#DC2626',
    },
    activeTabText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    inactiveTabText: {
        color: '#6B7280',
        fontSize: 14,
        fontWeight: '700',
    },
    episodeList: {
        gap: 16,
        marginTop: 12,
    },
});

export default WatchFilmScreen;
