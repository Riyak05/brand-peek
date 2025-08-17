import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { COLORS } from '../constants/colors';
import { GRADIENTS } from '../constants/gradients';
import { TYPOGRAPHY } from '../constants/typography';
import { api } from '../services/api';
import FollowButton from '../components/FollowButton';
import LoadingSpinner from '../components/LoadingSpinner';

const BrandDetailScreen = ({ route, navigation }) => {
  const { brandId } = route.params;
  const [brand, setBrand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchBrandDetails();
  }, [brandId]);

  const fetchBrandDetails = async () => {
    try {
      setLoading(true);
      const response = await api.getBrandById(brandId);
      if (response.success) {
        setBrand(response.data);
      } else {
        setError('Failed to fetch brand details');
      }
    } catch (err) {
      setError('Brand not found');
      console.error('Error fetching brand details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={handleBackPress}
        activeOpacity={0.7}
      >
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>
      
      <View style={styles.brandInfo}>
        <Image
          source={{ uri: brand.logo }}
          style={styles.brandLogo}
          resizeMode="contain"
        />
        <Text style={styles.brandName}>{brand.name}</Text>
        <Text style={styles.brandCategory}>{brand.category}</Text>
      </View>
      
      <FollowButton />
    </View>
  );

  const renderDetailSection = (title, content, isLast = false) => (
    <View style={[styles.detailSection, isLast && styles.lastSection]}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionContent}>{content}</Text>
    </View>
  );

  if (loading) {
    return (
      <LinearGradient
        colors={GRADIENTS.SUBTLE.colors}
        style={styles.container}
      >
        <LoadingSpinner />
      </LinearGradient>
    );
  }

  if (error || !brand) {
    return (
      <LinearGradient
        colors={GRADIENTS.SUBTLE.colors}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.errorContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackPress}
              activeOpacity={0.7}
            >
              <Text style={styles.backButtonText}>←</Text>
            </TouchableOpacity>
            <Text style={styles.errorText}>{error || 'Brand not found'}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={GRADIENTS.SUBTLE.colors}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {renderHeader()}
          
          <View style={styles.content}>
            <Text style={styles.oneLiner}>{brand.oneLiner}</Text>
            
            {renderDetailSection('About', brand.description)}
            {renderDetailSection('Founded', brand.founded.toString())}
            {renderDetailSection('Headquarters', brand.headquarters)}
            {renderDetailSection('Website', brand.website)}
            {renderDetailSection('Followers', brand.followers, true)}
          </View>
        </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.BACKGROUND_SECONDARY,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  backButtonText: {
    fontSize: TYPOGRAPHY.FONT_SIZE_XL,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_BOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  brandInfo: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 20,
  },
  brandLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
    backgroundColor: COLORS.WHITE,
  },
  brandName: {
    fontSize: TYPOGRAPHY.FONT_SIZE_3XL,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_BOLD,
    color: COLORS.TEXT_PRIMARY,
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: TYPOGRAPHY.LETTER_SPACING_TIGHT,
  },
  brandCategory: {
    fontSize: TYPOGRAPHY.FONT_SIZE_MD,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_MEDIUM,
    color: COLORS.BRAND_PRIMARY,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  oneLiner: {
    fontSize: TYPOGRAPHY.FONT_SIZE_LG,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_MEDIUM,
    color: COLORS.TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.LINE_HEIGHT_NORMAL,
    marginBottom: 32,
    fontStyle: 'italic',
  },
  detailSection: {
    marginBottom: 24,
    padding: 20,
    backgroundColor: COLORS.BACKGROUND_SECONDARY,
    borderRadius: 16,
    shadowColor: COLORS.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lastSection: {
    marginBottom: 0,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.FONT_SIZE_MD,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_SEMIBOLD,
    color: COLORS.BRAND_PRIMARY,
    marginBottom: 8,
    letterSpacing: TYPOGRAPHY.LETTER_SPACING_WIDE,
  },
  sectionContent: {
    fontSize: TYPOGRAPHY.FONT_SIZE_MD,
    fontWeight: TYPOGRAPHY.FONT_WEIGHT_REGULAR,
    color: COLORS.TEXT_PRIMARY,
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
    marginTop: 40,
  },
});

export default BrandDetailScreen;
