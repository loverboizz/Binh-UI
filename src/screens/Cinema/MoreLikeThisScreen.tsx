import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { ChevronLeft, Mic, Search, X } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import CategoryChip from '../../components/CategoryChip';
import MovieResultRow from '../../components/MovieResultRow';

const movie1 = 'https://www.figma.com/api/mcp/asset/902dff31-d7aa-4cfb-af7c-63eb145aedfe';
const movie2 = 'https://www.figma.com/api/mcp/asset/6b2d32f5-afb5-46ff-96d6-57f196d242f0';
const movie3 = 'https://www.figma.com/api/mcp/asset/f3482446-d85d-4b8f-9840-d9c75e3f3a13';

const MoreLikeThisScreen = () => {
    const [query, setQuery] = useState('Không gian vũ trụ');
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.topBar}>
                    <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
                        <ChevronLeft size={18} color="#9CA3AF" />
                    </TouchableOpacity>
                    <View style={styles.searchBox}>
                        <Search size={13} color="#9CA3AF" />
                        <TextInput
                            value={query}
                            onChangeText={setQuery}
                            style={styles.searchInput}
                            placeholder="Tìm kiếm"
                            placeholderTextColor="#9CA3AF"
                        />
                        <TouchableOpacity>
                            <X size={13} color="#6B7280" />
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity style={styles.iconButton}>
                        <Mic size={16} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
                    <CategoryChip label="Tất cả" active />
                    <CategoryChip label="Phim lẻ" />
                    <CategoryChip label="Phim bộ" />
                    <CategoryChip label="Khoa học viễn tưởng" />
                </ScrollView>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Kết quả hàng đầu</Text>
                    <View style={styles.results}>
                        <MovieResultRow
                            title="The Voyage: Khởi…"
                            subtitle="2024 • Sci-Fi • Phiêu lưu"
                            image={movie1}
                            duration="2h 49m"
                        />
                        <MovieResultRow
                            title="Trạm Không Gian Alpha"
                            subtitle="2023 • Series • 2 Mùa"
                            image={movie2}
                        />
                        <MovieResultRow
                            title="Sự Sống Trái Đất"
                            subtitle="2021 • Sci-Fi • Hành động"
                            image={movie3}
                            duration="1h 55m"
                        />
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
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#1F2937',
        backgroundColor: '#0F1014',
    },
    iconButton: {
        padding: 8,
    },
    searchBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(31,41,55,0.8)',
        borderWidth: 1,
        borderColor: '#374151',
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 8,
    },
    searchInput: {
        flex: 1,
        color: '#FFFFFF',
        fontSize: 14,
    },
    chipRow: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(31,41,55,0.5)',
    },
    section: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    sectionTitle: {
        color: '#9CA3AF',
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 0.65,
        textTransform: 'uppercase',
        marginBottom: 16,
    },
    results: {
        gap: 16,
    },
});

export default MoreLikeThisScreen;
