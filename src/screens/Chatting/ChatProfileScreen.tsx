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
import { ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const heroImage = 'https://www.figma.com/api/mcp/asset/157f56a5-3c35-40c9-8004-51d97e6501a0';
const avatarImage = 'https://www.figma.com/api/mcp/asset/5a05f458-6abd-4e57-89b9-95be4362009a';

const ChatProfileScreen = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.heroWrap}>
                    <ImageBackground source={{ uri: heroImage }} style={styles.heroImage}>
                        <View style={styles.heroGradient} />
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                            <ArrowLeft size={20} color="#FFFFFF" />
                        </TouchableOpacity>
                    </ImageBackground>
                    <View style={styles.avatarWrap}>
                        <Image source={{ uri: avatarImage }} style={styles.avatar} />
                        <Text style={styles.avatarInitials}>AD</Text>
                    </View>
                </View>

                <View style={styles.body}>
                    <Text style={styles.name}>Alex Design</Text>
                    <Text style={styles.role}>Giám đốc Sáng tạo UI/UX</Text>

                    <View style={styles.infoCard}>
                        <Text style={styles.infoLabel}>THÔNG TIN LIÊN LẠC</Text>
                        <Text style={styles.infoValue}>+84 901 234 567</Text>
                        <Text style={[styles.infoLabel, styles.infoLabelSpacing]}>GIỚI THIỆU</Text>
                        <Text style={styles.infoText}>
                            Đam mê thiết kế các giao diện ứng dụng di động theo phong cách tối giản, sang trọng và tối ưu
                            hóa trải nghiệm người dùng cao cấp.
                        </Text>
                    </View>

                    <TouchableOpacity style={styles.primaryButton}>
                        <Text style={styles.primaryButtonText}>Nhắn tin trực tiếp</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    container: {
        paddingBottom: 24,
    },
    heroWrap: {
        height: 300,
    },
    heroImage: {
        height: 288,
    },
    heroGradient: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.35)',
    },
    backButton: {
        position: 'absolute',
        left: 24,
        top: 48,
    },
    avatarWrap: {
        position: 'absolute',
        left: 24,
        bottom: -40,
        width: 104,
        height: 104,
        borderRadius: 52,
        backgroundColor: '#FFFFFF',
        borderWidth: 4,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 20 },
        shadowOpacity: 0.2,
        shadowRadius: 25,
        elevation: 8,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
        position: 'absolute',
    },
    avatarInitials: {
        fontSize: 42,
        color: '#FFFFFF',
        fontWeight: '500',
    },
    body: {
        paddingTop: 64,
        paddingHorizontal: 24,
    },
    name: {
        fontSize: 30,
        fontWeight: '800',
        color: '#1E3A8A',
    },
    role: {
        fontSize: 16,
        fontWeight: '700',
        color: '#2563EB',
        marginTop: 4,
    },
    infoCard: {
        marginTop: 24,
        backgroundColor: '#F8FAFC',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        padding: 20,
        gap: 8,
    },
    infoLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 0.6,
    },
    infoLabelSpacing: {
        marginTop: 8,
    },
    infoValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
    },
    infoText: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22.75,
    },
    primaryButton: {
        marginTop: 24,
        backgroundColor: '#2563EB',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        elevation: 6,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default ChatProfileScreen;
