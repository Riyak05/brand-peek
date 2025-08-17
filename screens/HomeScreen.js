import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { COLORS } from '../constants/colors';
import { GRADIENTS } from '../constants/gradients';
import { TYPOGRAPHY } from '../constants/typography';
import { api } from '../services/api';
import BrandCard from '../components/BrandCard';
import LoadingSpinner from '../components/LoadingSpinner';

const HomeScreen = ({ navigation }) => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const response = await api.getBrands();
      if (response.success) {
        setBrands(response.data);
      } else {
        setError('Failed to fetch brands');
      }
    } catch (err) {
      setError('Network error occurred');
      console.error('Error fetching brands:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBrandPress = (brand) => {
    navigation.navigate('BrandDetail', { brandId: brand.id });
  };

  const renderBrandItem = ({ item }) => (
    <BrandCard brand={item} onPress={() => handleBrandPress(item)} />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Top Brands Today</Text>
      <Text style={styles.subtitle}>Discover the world's leading brands</Text>
    </View>
  );

  if (loading) {
    return (
      <LinearGradient
        colors={GRADIENTS.RADIAL_MAIN.colors}
        locations={GRADIENTS.RADIAL_MAIN.locations}
        start={GRADIENTS.RADIAL_MAIN.start}
        end={GRADIENTS.RADIAL_MAIN.end}
        style={styles.container}
      >
        <LoadingSpinner />
      </LinearGradient>
    );
  }

  if (error) {
    return (
      <LinearGradient
        colors={GRADIENTS.RADIAL_MAIN.colors}
        locations={GRADIENTS.RADIAL_MAIN.locations}
        start={GRADIENTS.RADIAL_MAIN.start}
        end={GRADIENTS.RADIAL_MAIN.end}
        style={styles.container}
      >
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retryText}>Pull to refresh</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={GRADIENTS.RADIAL_MAIN.colors}
      locations={GRADIENTS.RADIAL_MAIN.locations}
      start={GRADIENTS.RADIAL_MAIN.start}
      end={GRADIENTS.RADIAL_MAIN.end}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      <SafeAreaView style={styles.safeArea}>
        <FlatList
          data={brands}
          renderItem={renderBrandItem}
          keyExtractor={(item) => item.id.toString()}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          onRefresh={fetchBrands}
          refreshing={loading}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.FONT_SIZE_4XL,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_BOLD,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: TYPOGRAPHY.LETTER_SPACING_TIGHT,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.FONT_SIZE_MD,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.LINE_HEIGHT_NORMAL,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: TYPOGRAPHY.FONT_SIZE_LG,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_MEDIUM,
    color: COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryText: {
    fontSize: TYPOGRAPHY.FONT_SIZE_MD,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_REGULAR,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
  },
});

export default HomeScreen;
