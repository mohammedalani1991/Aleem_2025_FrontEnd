// Helper function to validate required fields
const validateRequired = (value, errorMsg) => value ? '' : errorMsg;

// Helper function to validate range values
const validateRange = (value, min, max, errorMsg) => {
  if (!value && value !== 0) return '';
  if (value < min || value > max) return errorMsg;
  return '';
};

// Helper function to validate string length
const validateLength = (value, max, errorMsg) => {
  if (!value) return '';
  if (value.length > max) return errorMsg;
  return '';
};

// Main validation function
export const validateForm = (formData, errors) => {
  // Reset errors
  errors.indx = '';
  errors.courseId = '';
  errors.description = '';
  errors.applicationUserId = '';

  // Validate Indx (Required and Range: 1 to 1000)
  errors.indx = validateRequired(formData.indx, 'RequiredFieldError') ||
                validateRange(formData.indx, 1, 1000, 'RangeError');

  // Validate CourseId (Required)
  errors.courseId = validateRequired(formData.courseId, 'حقل الدورة مطلوب');

  // Validate Description (Required)
  errors.description = validateRequired(formData.description, 'هذا الحقل مطلوب');

  // Validate ApplicationUserId (Max Length: 450)
  errors.applicationUserId = validateLength(formData.applicationUserId, 450, 'String exceeds maximum length of 450 characters');

  // Return false if any error exists
  return !errors.indx && !errors.courseId && !errors.description && !errors.applicationUserId;
};
