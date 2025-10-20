// Helper function to validate required fields
const validateRequired = (value, errorMsg) => value ? '' : errorMsg;

// Helper function to validate string length
const validateLength = (value, min, max) => {
  if (!value) return '';
  if (value.length < min) return `Must be at least ${min} characters long`;
  if (value.length > max) return `Must be less than ${max} characters long`;
  return '';
};

// Main validation function
export const validateForm = (formData, errors) => {
  // Reset errors
  errors.name = '';
  errors.image = '';

  // Validate Category Name
  errors.name = validateRequired(formData.name, 'Category Name is required') ||
                validateLength(formData.name, 3, 50, 'Category Name');

  // Validate Image
  errors.image = validateRequired(formData.image, 'Image is required') ||
                 validateLength(formData.image, 5, 100, 'Image URL');

  // Return false if any error exists
  return !errors.name && !errors.image;
};
