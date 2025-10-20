import { ref } from 'vue';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';
import { useToast } from 'vue-toastification';

/**
 * Composable for gallery/media library utilities
 */
export function useGallery() {
  const toast = useToast();
  const uploading = ref(false);
  const uploadProgress = ref(0);

  /**
   * Upload a single image to the gallery
   * @param {File} file - The image file to upload
   * @param {Object} metadata - Optional metadata (title, altText, category)
   * @returns {Promise<string>} - The uploaded file path
   */
  const uploadImage = async (file, metadata = {}) => {
    if (!file) {
      throw new Error('No file provided');
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error('File size exceeds 5MB limit');
      throw new Error('File too large');
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      throw new Error('Invalid file type');
    }

    uploading.value = true;
    uploadProgress.value = 0;

    try {
      const response = await api.uploadGalleryImage(file, metadata);
      uploadProgress.value = 100;

      const filePath = response.data.filePath || response.data.path;
      toast.success('Image uploaded successfully!');

      return filePath;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
      throw error;
    } finally {
      uploading.value = false;
      uploadProgress.value = 0;
    }
  };

  /**
   * Upload multiple images to the gallery
   * @param {File[]} files - Array of image files to upload
   * @param {string} category - Category for all uploaded images
   * @returns {Promise<Array>} - Array of uploaded file paths
   */
  const uploadMultipleImages = async (files, category = 'general') => {
    if (!files || files.length === 0) {
      throw new Error('No files provided');
    }

    // Validate file sizes
    const maxSize = 5 * 1024 * 1024;
    const validFiles = files.filter(file => {
      if (file.size > maxSize) {
        toast.error(`${file.name} exceeds 5MB limit`);
        return false;
      }
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not an image file`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) {
      throw new Error('No valid files to upload');
    }

    uploading.value = true;
    uploadProgress.value = 0;

    try {
      const response = await api.uploadMultipleGalleryImages(validFiles, category);
      uploadProgress.value = 100;

      const filePaths = response.data.files || response.data;
      toast.success(`${validFiles.length} image(s) uploaded successfully!`);

      return filePaths;
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload images');
      throw error;
    } finally {
      uploading.value = false;
      uploadProgress.value = 0;
    }
  };

  /**
   * Copy image URL to clipboard
   * @param {string} filePath - The file path to copy
   * @returns {Promise<boolean>} - Success status
   */
  const copyToClipboard = async (filePath) => {
    try {
      const fullUrl = getImageUrl(filePath);
      await navigator.clipboard.writeText(fullUrl);
      toast.success('URL copied to clipboard!');
      return true;
    } catch (error) {
      console.error('Failed to copy:', error);
      toast.error('Failed to copy URL');
      return false;
    }
  };

  /**
   * Format file size to human-readable string
   * @param {number} bytes - File size in bytes
   * @returns {string} - Formatted file size
   */
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  /**
   * Get full image URL from relative path
   * @param {string} filePath - Relative file path
   * @returns {string} - Full image URL
   */
  const getFullImageUrl = (filePath) => {
    return getImageUrl(filePath);
  };

  /**
   * Validate image file
   * @param {File} file - The file to validate
   * @param {number} maxSize - Maximum file size in bytes (default 5MB)
   * @returns {Object} - { valid: boolean, error: string }
   */
  const validateImageFile = (file, maxSize = 5 * 1024 * 1024) => {
    if (!file) {
      return { valid: false, error: 'No file provided' };
    }

    if (!file.type.startsWith('image/')) {
      return { valid: false, error: 'File must be an image' };
    }

    if (file.size > maxSize) {
      return { valid: false, error: `File size exceeds ${formatFileSize(maxSize)} limit` };
    }

    return { valid: true, error: null };
  };

  return {
    // State
    uploading,
    uploadProgress,

    // Methods
    uploadImage,
    uploadMultipleImages,
    copyToClipboard,
    formatFileSize,
    getFullImageUrl,
    validateImageFile
  };
}
