import * as yup from 'yup';

export const categoryValidationSchema = yup.object().shape({
  name: yup.string()
  .required()
    .max(100, 'Category name cannot exceed 100 characters'), // Maximum length is 100 characters
  isActive: yup.boolean(), // No additional constraints
  image: yup.string()
    .max(100, 'Image URL cannot exceed 100 characters') // Maximum length is 100 characters
});
