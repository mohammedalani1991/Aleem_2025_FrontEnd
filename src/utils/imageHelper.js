/**
 * Image Helper Utility
 * Converts relative image paths to absolute URLs using the API base URL
 */

// Get the API base URL from environment variables
const getApiBaseUrl = () => {
  // Remove '/api' suffix if present to get the root URL
  const apiUrl = process.env.VUE_APP_API_URL || 'http://localhost:5296/api';
  return apiUrl.replace(/\/api$/, '');
};

/**
 * Converts a relative or absolute image path to a full absolute URL
 * @param {string} imagePath - The image path (relative or absolute)
 * @returns {string} The full absolute URL to the image
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) {
    return '';
  }

  // If it's already an absolute URL (starts with http:// or https://), return as-is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // If it's a data URL (base64), return as-is
  if (imagePath.startsWith('data:')) {
    return imagePath;
  }

  const baseUrl = getApiBaseUrl();

  // Ensure the path starts with a slash
  const normalizedPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;

  return `${baseUrl}${normalizedPath}`;
};

/**
 * Gets the full URL for a course image
 * @param {string} imagePath - The course image path
 * @returns {string} The full absolute URL
 */
export const getCourseImageUrl = (imagePath) => {
  return getImageUrl(imagePath);
};

/**
 * Gets the full URL for an instructor image
 * @param {string} imagePath - The instructor image path
 * @returns {string} The full absolute URL
 */
export const getInstructorImageUrl = (imagePath) => {
  return getImageUrl(imagePath);
};

export default {
  getImageUrl,
  getCourseImageUrl,
  getInstructorImageUrl
};
