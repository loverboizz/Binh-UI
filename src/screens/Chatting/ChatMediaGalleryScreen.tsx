import React from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const images = [
    'https://www.figma.com/api/mcp/asset/0fd6132b-5ebf-4680-bca9-b11ba8faf102',
    'https://www.figma.com/api/mcp/asset/0dd75ca4-3c47-45e5-9981-804c7d277bee',
    'https://www.figma.com/api/mcp/asset/4c002c2f-8db4-488b-bf57-5e96d02eb844',
    'https://www.figma.com/api/mcp/asset/168768c5-f6d8-4bb5-87df-f235950ac096',
    'https://www.figma.com/api/mcp/asset/684655ac-6d3c-438e-afb8-03fcd7c8bb21',
    'https://www.figma.com/api/mcp/asset/73504227-f686-4fe4-b3ef-d95f98547f53',
    'https://www.figma.com/api/mcp/asset/c4179dfa-f598-4bbb-a2eb-8023a291d0a5',
    'https://www.figma.com/api/mcp/asset/67568886-bb79-4da8-ab67-23ae37071c80',
    'https://www.figma.com/api/mcp/asset/a1bece6d-7fb0-4bfc-a9ce-e53d39e3d0cd',
];

const ChatMediaGalleryScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={18} color="#64748B" />
                </TouchableOpacity>
                <Text style={styles.title}>Ảnh & Đa phương tiện</Text>
            </View>

            <View style={styles.tabs}>
                <View style={styles.tabActive}>
                    <Text style={styles.tabActiveText}>Tất cả</Text>
                </View>
                <Text style={styles.tabText}>Gần đây</Text>
                <Text style={styles.tabText}>Tài liệu</Text>
            </View>

            <FlatList
                data={images}
                numColumns={3}
                keyExtractor={(item, index) => `${item}-${index}`}
                columnWrapperStyle={styles.row}
                contentContainerStyle={styles.gallery}
                renderItem={({ item }) => (
                    <View style={styles.imageWrap}>
                        <Image source={{ uri: item }} style={styles.image} />
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1E3A8A',
    },
    tabs: {
        flexDirection: 'row',
        gap: 16,
        paddingHorizontal: 24,
        paddingBottom: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    tabActive: {
        borderBottomWidth: 2,
        borderBottomColor: '#2563EB',
        paddingBottom: 10,
    },
    tabActiveText: {
        color: '#2563EB',
        fontSize: 14,
        fontWeight: '700',
    },
    tabText: {
        color: '#94A3B8',
        fontSize: 14,
        fontWeight: '700',
        paddingBottom: 10,
    },
    gallery: {
        padding: 4,
    },
    row: {
        gap: 4,
    },
    imageWrap: {
        flex: 1,
        aspectRatio: 1,
        borderRadius: 2,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});

export default ChatMediaGalleryScreen;
