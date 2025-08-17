// Mock API service for BrandPeek app
// In a real app, this would connect to a backend service

// Mock brand data
const MOCK_BRANDS = [
  {
    id: 1,
    name: 'Nike',
    logo: 'https://via.placeholder.com/80x80/0066FF/FFFFFF?text=N',
    oneLiner: 'Just Do It - Innovation in every step',
    description: 'Nike is a global leader in athletic footwear, apparel, and equipment. Founded in 1964, Nike has revolutionized sports culture with innovative designs and cutting-edge technology.',
    followers: '2.5M',
    founded: 1964,
    headquarters: 'Beaverton, Oregon',
    website: 'nike.com',
    category: 'Sports & Lifestyle'
  },
  {
    id: 2,
    name: 'Apple',
    logo: 'https://via.placeholder.com/80x80/FFFFFF/000000?text=A',
    oneLiner: 'Think Different - Technology that empowers',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. Known for innovative design and user experience.',
    followers: '4.2M',
    founded: 1976,
    headquarters: 'Cupertino, California',
    website: 'apple.com',
    category: 'Technology'
  },
  {
    id: 3,
    name: 'Coca-Cola',
    logo: 'https://via.placeholder.com/80x80/FF0000/FFFFFF?text=C',
    oneLiner: 'Taste the Feeling - Refreshment worldwide',
    description: 'Coca-Cola is a global beverage company offering over 500 brands in more than 200 countries. The company is committed to making a difference in communities around the world.',
    followers: '1.8M',
    founded: 1886,
    headquarters: 'Atlanta, Georgia',
    website: 'coca-cola.com',
    category: 'Beverages'
  },
  {
    id: 4,
    name: 'Tesla',
    logo: 'https://via.placeholder.com/80x80/00FF00/000000?text=T',
    oneLiner: 'Accelerating the world\'s transition to sustainable energy',
    description: 'Tesla designs, develops, manufactures, leases, and sells electric vehicles, energy generation and storage systems, and offers services related to its products.',
    followers: '3.1M',
    founded: 2003,
    headquarters: 'Austin, Texas',
    website: 'tesla.com',
    category: 'Automotive & Energy'
  },
  {
    id: 5,
    name: 'Starbucks',
    logo: 'https://via.placeholder.com/80x80/006241/FFFFFF?text=S',
    oneLiner: 'To inspire and nurture the human spirit',
    description: 'Starbucks is the premier roaster, marketer, and retailer of specialty coffee in the world, operating in 84 markets with over 33,000 stores worldwide.',
    followers: '2.9M',
    founded: 1971,
    headquarters: 'Seattle, Washington',
    website: 'starbucks.com',
    category: 'Food & Beverage'
  },
  {
    id: 6,
    name: 'Adidas',
    logo: 'https://via.placeholder.com/80x80/000000/FFFFFF?text=A',
    oneLiner: 'Impossible is Nothing - Sport performance',
    description: 'Adidas is a global leader in the sporting goods industry, offering a wide range of products including footwear, apparel, and accessories for sports and lifestyle.',
    followers: '1.6M',
    founded: 1949,
    headquarters: 'Herzogenaurach, Germany',
    website: 'adidas.com',
    category: 'Sports & Lifestyle'
  },
  {
    id: 7,
    name: 'Netflix',
    logo: 'https://via.placeholder.com/80x80/E50914/FFFFFF?text=N',
    oneLiner: 'See What\'s Next - Entertainment unlimited',
    description: 'Netflix is a streaming entertainment service with over 200 million paid memberships in over 190 countries enjoying TV series, documentaries, and feature films.',
    followers: '3.7M',
    founded: 1997,
    headquarters: 'Los Gatos, California',
    website: 'netflix.com',
    category: 'Entertainment'
  },
  {
    id: 8,
    name: 'McDonald\'s',
    logo: 'https://via.placeholder.com/80x80/FFC72C/000000?text=M',
    oneLiner: 'I\'m Lovin\' It - Fast food excellence',
    description: 'McDonald\'s is the world\'s leading global foodservice retailer with over 38,000 locations in over 100 countries, serving millions of customers daily.',
    followers: '2.3M',
    founded: 1940,
    headquarters: 'Chicago, Illinois',
    website: 'mcdonalds.com',
    category: 'Food & Beverage'
  }
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Get all brands
  async getBrands() {
    await delay(800); // Simulate network delay
    return {
      success: true,
      data: MOCK_BRANDS,
      message: 'Brands fetched successfully'
    };
  },

  // Get brand by ID
  async getBrandById(id) {
    await delay(500);
    const brand = MOCK_BRANDS.find(b => b.id === parseInt(id));
    
    if (!brand) {
      throw new Error('Brand not found');
    }
    
    return {
      success: true,
      data: brand,
      message: 'Brand fetched successfully'
    };
  },

  // Search brands
  async searchBrands(query) {
    await delay(600);
    const filtered = MOCK_BRANDS.filter(brand => 
      brand.name.toLowerCase().includes(query.toLowerCase()) ||
      brand.category.toLowerCase().includes(query.toLowerCase())
    );
    
    return {
      success: true,
      data: filtered,
      message: 'Search completed successfully'
    };
  }
};
