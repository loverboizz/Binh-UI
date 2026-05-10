import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { ChevronLeft, Search, Home, PieChart, Grid, BarChart3, User } from 'lucide-react-native';
import { Colors } from '../../theme/colors';
import MoviePosterCard from '../../components/MoviePosterCard';

const { width } = Dimensions.get('window');

const topMoviePoster = 'https://www.figma.com/api/mcp/asset/8049cd9c-47b7-4f2c-b456-18df2182ea8e';
const topMoviePosterAlt = 'https://www.figma.com/api/mcp/asset/01df0ba5-23d9-4ba3-ae37-b39ac9c08b94';

const ExploreMovieScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Now Showing');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
          <ChevronLeft size={24} color={Colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Explore Movie</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Search size={22} color={Colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <View style={styles.tabBackground}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'Now Showing' && styles.activeTabButton]}
            onPress={() => setActiveTab('Now Showing')}
          >
            <Text style={[styles.tabText, activeTab === 'Now Showing' && styles.activeTabText]}>
              Now Showing
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'Upcoming' && styles.activeTabButton]}
            onPress={() => setActiveTab('Upcoming')}
          >
            <Text style={[styles.tabText, activeTab === 'Upcoming' && styles.activeTabText]}>Upcoming</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Movies</Text>
          <TouchableOpacity>
            <Text style={styles.seeMoreText}>See more</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topMoviesScroll}>
          <MoviePosterCard
            title="Wood"
            rating={5}
            image={topMoviePoster}
            onPress={() => navigation.navigate('CinemaDetail' as never)}
          />
          <MoviePosterCard title="Wood" rating={5} image={topMoviePosterAlt} />
          <MoviePosterCard title="Wood" rating={5} image={topMoviePoster} />
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recommended</Text>
        </View>

        <View style={styles.recommendedGrid}>
          <MoviePosterCard
            title="Wood"
            rating={5}
            image={topMoviePoster}
            width={(width - 48) / 2}
            height={246}
          />
          <MoviePosterCard
            title="Wood"
            rating={5}
            image={topMoviePosterAlt}
            width={(width - 48) / 2}
            height={246}
          />
        </View>

        <View style={{ height: 140 }} />
      </ScrollView>

      <View style={styles.bottomMenu}>
        <View style={styles.menuItem}>
          <Home size={20} color="#6C757D" />
          <Text style={styles.menuLabel}>Home</Text>
        </View>
        <View style={styles.menuItem}>
          <PieChart size={20} color="#6C757D" />
          <Text style={styles.menuLabel}>Portfolio</Text>
        </View>
        <View style={styles.menuItem}>
          <Grid size={20} color="#6C757D" />
          <Text style={styles.menuLabel}>More</Text>
        </View>
        <View style={styles.menuItem}>
          <BarChart3 size={20} color="#6C757D" />
          <Text style={styles.menuLabel}>Market</Text>
        </View>
        <View style={styles.menuItem}>
          <User size={20} color="#6C757D" />
          <Text style={styles.menuLabel}>Profile</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  tabContainer: {
    paddingHorizontal: 46,
    paddingVertical: 8,
  },
  tabBackground: {
    flexDirection: 'row',
    backgroundColor: '#918B8B',
    borderRadius: 44,
    height: 47,
    padding: 4,
    shadowColor: '#FFFFFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 44,
  },
  activeTabButton: {
    backgroundColor: '#4171E2',
  },
  tabText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  seeMoreText: {
    fontSize: 12,
    fontWeight: '300',
    color: '#FFFFFF',
  },
  topMoviesScroll: {
    gap: 30,
    paddingBottom: 28,
  },
  recommendedGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
  },
  bottomMenu: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  menuItem: {
    alignItems: 'center',
    gap: 6,
  },
  menuLabel: {
    fontSize: 10,
    color: '#6C757D',
  },
});

export default ExploreMovieScreen;
