export const validateForm = (formData) => {
  const errors = {};

  // Example validation for required fields
  if (!formData.title) {
    errors.title = "Title is required.";
  }

  if (!formData.description) {
    errors.description = "Description is required.";
  }

  if (!Number.isInteger(formData.indx)) {
    errors.indx = "Index must be a valid number.";
  }

  return errors;
};
