// src/services/blogService.js
const BASE_URL = 'https://api.oluwasetemi.dev';

export const blogService = {
  /**
   * Centralized image handling to resolve Cloudinary IDs and full URLs
   */
  getImageUrl(imagePath) {
    // Handle null/undefined/empty values
    if (!imagePath || imagePath === 'null' || imagePath === 'undefined') {
      return 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800';
    }
    
    // If it's already a full URL, return as-is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }

    // Direct resolution using the /uploads/ path for unique API IDs
    return `${BASE_URL}/uploads/${imagePath}`;
  },

  /**
   * Fetch all posts and normalize the nested 'data' response
   */
  async fetchAllPosts() {
    try {
      const response = await fetch(`${BASE_URL}/posts`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      return result.data || result;
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw error;
    }
  },

  /**
   * Fetch a single post by ID with error handling for the 404 redirect
   */
  async fetchPostById(id) {
    try {
      const response = await fetch(`${BASE_URL}/posts/${id}`);
      if (!response.ok) throw new Error('Post not found');
      const result = await response.json();
      return result.data || result;
    } catch (error) {
      console.error('Error fetching post:', error);
      throw error;
    }
  },

  /**
   * Helper to extract unique categories for the filter bar
   */
  getUniqueCategories(posts) {
    if (!posts || !Array.isArray(posts)) return ['All'];
    // Map existing categories and filter out null values
    const categories = posts.map(post => post.category).filter(Boolean);
    // Return a unique set of categories starting with 'All'
    return ['All', ...new Set(categories)];
  }
};