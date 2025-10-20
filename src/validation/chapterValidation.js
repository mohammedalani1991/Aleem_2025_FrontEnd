// Helper function to validate required fields
const validateRequired = (value, errorMsg) => value ? '' : errorMsg;

// Helper function to validate integer range
const validateInteger = (value, min, max) => {
  if (value === undefined || value === null) return '';
  if (value < min) return `Must be at least ${min}`;
  if (value > max) return `Must be less than ${max}`;
  return '';
};

// Main validation function
export const validateForm = (formData, errors) => {
  // Reset errors
  errors.name = '';
  errors.indx = '';
  errors.courseId = '';

  // Validate Chapter Name
  errors.name = validateRequired(formData.name, 'Chapter Name is required');

  // Validate Index
  errors.indx = validateRequired(formData.indx, 'Index is required') ||
                 validateInteger(formData.indx, 0, 100);

  // Validate Course ID
  errors.courseId = validateRequired(formData.courseId, 'Course ID is required');

  // Return false if any error exists
  return !errors.name && !errors.indx && !errors.courseId;
};
