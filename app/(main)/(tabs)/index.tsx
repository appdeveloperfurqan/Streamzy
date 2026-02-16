import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl, Image } from 'react-native';
import ScreenWrapper from '@core/ScreenWrapper';
import AppText, { Variant } from '@core/AppText';
import AppHeader from '@core/AppHeader';
import { useUIStore } from '@store/UIStore';
import { darkTheme, lightTheme } from '@theme/colors';
import { hp, wp } from '@theme/spacing';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Mock data for live streams
const MOCK_STREAMS = [
    {
        id: '1',
        title: 'Epic Gaming Session - Valorant Ranked',
        streamer: 'ProGamer123',
        avatar: 'https://i.pravatar.cc/150?img=1',
        thumbnail: 'https://picsum.photos/400/600?random=1',
        viewers: 1234,
        category: 'Gaming',
        isLive: true,
    },
    {
        id: '2',
        title: 'Chill Music Vibes 🎵',
        streamer: 'DJMaster',
        avatar: 'https://i.pravatar.cc/150?img=2',
        thumbnail: 'https://picsum.photos/400/600?random=2',
        viewers: 567,
        category: 'Music',
        isLive: true,
    },
    {
        id: '3',
        title: 'Cooking Show - Italian Cuisine',
        streamer: 'ChefAnna',
        avatar: 'https://i.pravatar.cc/150?img=3',
        thumbnail: 'https://picsum.photos/400/600?random=3',
        viewers: 890,
        category: 'Cooking',
        isLive: true,
    },
    {
        id: '4',
        title: 'Fitness Workout Live',
        streamer: 'FitCoach',
        avatar: 'https://i.pravatar.cc/150?img=4',
        thumbnail: 'https://picsum.photos/400/600?random=4',
        viewers: 2341,
        category: 'Fitness',
        isLive: true,
    },
    {
        id: '5',
        title: 'Art & Drawing Tutorial',
        streamer: 'ArtistPro',
        avatar: 'https://i.pravatar.cc/150?img=5',
        thumbnail: 'https://picsum.photos/400/600?random=5',
        viewers: 456,
        category: 'Art',
        isLive: true,
    },
];

const CATEGORIES = ['For You', 'Following', 'Gaming', 'Music', 'Cooking', 'Fitness', 'Art', 'Tech'];

export default function HomeScreen() {
    const { theme } = useUIStore();
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [selectedCategory, setSelectedCategory] = useState('For You');
    const [refreshing, setRefreshing] = useState(false);
    const [streams, setStreams] = useState(MOCK_STREAMS);

    const onRefresh = () => {
        setRefreshing(true);
        // Simulate API call
        setTimeout(() => {
            setStreams([...MOCK_STREAMS]);
            setRefreshing(false);
        }, 1500);
    };

    const renderCategoryPill = ({ item }: { item: string }) => {
        const isSelected = item === selectedCategory;
        return (
            <TouchableOpacity
                style={[
                    styles.categoryPill,
                    {
                        backgroundColor: isSelected ? currentTheme.accentPrimary : currentTheme.surface,
                        borderColor: isSelected ? currentTheme.accentPrimary : currentTheme.border,
                    },
                ]}
                onPress={() => setSelectedCategory(item)}
            >
                <AppText
                    variant={Variant.bodyMedium}
                    color={isSelected ? '#FFFFFF' : currentTheme.textPrimary}
                    style={{ fontWeight: isSelected ? 'bold' : 'normal' }}
                >
                    {item}
                </AppText>
            </TouchableOpacity>
        );
    };

    const renderStreamCard = ({ item }: { item: typeof MOCK_STREAMS[0] }) => {
        return (
            <TouchableOpacity style={styles.streamCard}>
                {/* Thumbnail */}
                <View style={styles.thumbnailContainer}>
                    <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />

                    {/* Live Badge */}
                    <LinearGradient
                        colors={['#FF0000', '#CC0000']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.liveBadge}
                    >
                        <View style={styles.liveDot} />
                        <AppText variant={Variant.caption} color="#FFFFFF" style={{ fontWeight: 'bold', marginLeft: 4 }}>
                            LIVE
                        </AppText>
                    </LinearGradient>

                    {/* Viewer Count */}
                    <View style={[styles.viewerBadge, { backgroundColor: 'rgba(0, 0, 0, 0.7)' }]}>
                        <Ionicons name="eye" size={14} color="#FFFFFF" />
                        <AppText variant={Variant.caption} color="#FFFFFF" style={{ marginLeft: 4 }}>
                            {item.viewers >= 1000 ? `${(item.viewers / 1000).toFixed(1)}K` : item.viewers}
                        </AppText>
                    </View>

                    {/* Streamer Avatar (Overlapping) */}
                    <View style={[styles.avatarContainer, { borderColor: currentTheme.background }]}>
                        <Image source={{ uri: item.avatar }} style={styles.avatar} />
                    </View>
                </View>

                {/* Stream Info */}
                <View style={styles.streamInfo}>
                    <AppText variant={Variant.bodyMedium} numberOfLines={2} style={{ fontWeight: '600' }}>
                        {item.title}
                    </AppText>
                    <AppText variant={Variant.caption} color={currentTheme.textSecondary} style={{ marginTop: hp(0.5) }}>
                        {item.streamer}
                    </AppText>
                    <View style={styles.categoryTag}>
                        <AppText variant={Variant.caption} color={currentTheme.accentPrimary}>
                            {item.category}
                        </AppText>
                    </View>
                </View>
            </TouchableOpacity>
        );
    };

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <Ionicons name="videocam-off-outline" size={64} color={currentTheme.textSecondary} />
            <AppText variant={Variant.h3} style={{ marginTop: hp(2), textAlign: 'center' }}>
                No Live Streams
            </AppText>
            <AppText variant={Variant.bodyMedium} color={currentTheme.textSecondary} style={{ marginTop: hp(1), textAlign: 'center' }}>
                Be the first to go live!
            </AppText>
            <TouchableOpacity style={[styles.goLiveButton, { backgroundColor: currentTheme.accentPrimary }]}>
                <Ionicons name="videocam" size={20} color="#FFFFFF" />
                <AppText variant={Variant.bodyMedium} color="#FFFFFF" style={{ marginLeft: wp(2), fontWeight: 'bold' }}>
                    Go Live
                </AppText>
            </TouchableOpacity>
        </View>
    );

    return (
        <ScreenWrapper>
            <AppHeader
                title="Streamzy"
                rightIcon={
                    <TouchableOpacity>
                        <Ionicons name="search" size={24} color={currentTheme.textPrimary} />
                    </TouchableOpacity>
                }
            />

            {/* Category Pills */}
            <View style={styles.categoriesContainer}>
                <FlatList
                    data={CATEGORIES}
                    renderItem={renderCategoryPill}
                    keyExtractor={(item) => item}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesList}
                />
            </View>

            {/* Live Streams Feed */}
            <FlatList
                data={streams}
                renderItem={renderStreamCard}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.streamsList}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={currentTheme.accentPrimary}
                    />
                }
                ListEmptyComponent={renderEmptyState}
            />
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    categoriesContainer: {
        paddingVertical: hp(1.5),
    },
    categoriesList: {
        paddingHorizontal: wp(4),
        gap: wp(2),
    },
    categoryPill: {
        paddingHorizontal: wp(4),
        paddingVertical: hp(1),
        borderRadius: 20,
        borderWidth: 1,
    },
    streamsList: {
        paddingHorizontal: wp(4),
        paddingBottom: hp(2),
    },
    streamCard: {
        marginBottom: hp(3),
    },
    thumbnailContainer: {
        width: '100%',
        aspectRatio: 9 / 16,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
    },
    thumbnail: {
        width: '100%',
        height: '100%',
        backgroundColor: '#E5E5EA',
    },
    liveBadge: {
        position: 'absolute',
        top: 12,
        left: 12,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    liveDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#FFFFFF',
    },
    viewerBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    avatarContainer: {
        position: 'absolute',
        bottom: -20,
        left: 12,
        width: 48,
        height: 48,
        borderRadius: 24,
        borderWidth: 3,
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    streamInfo: {
        marginTop: hp(3),
        paddingHorizontal: wp(2),
    },
    categoryTag: {
        marginTop: hp(0.5),
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp(10),
    },
    goLiveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: wp(6),
        paddingVertical: hp(1.5),
        borderRadius: 24,
        marginTop: hp(3),
    },
});
