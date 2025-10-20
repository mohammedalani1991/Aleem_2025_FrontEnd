// Helper function to validate required fields
const validateRequired = (value, errorMsg) => value ? '' : errorMsg;

// Helper function to validate string length
const validateLength = (value, min, max, fieldName) => {
  if (!value) return '';
  if (value.length < min) return `${fieldName} يجب أن يكون على الأقل ${min} حرفًا`;
  if (value.length > max) return `${fieldName} يجب أن يكون أقل من ${max} حرفًا`;
  return '';
};

// Helper function to validate numerical values
const validateNumber = (value, min, errorMsg) => {
  if (value < min) return errorMsg;
  return '';
};

// Main validation function
export const validateForm = (formData, errors) => {
  // Reset errors
  errors.arName = '';
  errors.enName = '';
  errors.courseCategoryId = '';
  errors.totalMinutes = '';
  errors.image = '';
  errors.introductoryVideo = '';
  errors.flyer = '';
  errors.filePdf = '';
  errors.effort = '';
  errors.courseFees = '';
  errors.certificateCost = '';
  errors.overview = '';
  errors.introduction = '';
  errors.learningOutcomes = '';
  errors.requirements = '';
  errors.tags = '';
  errors.targetStudents = '';
  errors.importantDates = '';
  errors.language = '';
  errors.accessPassword = '';
  errors.passingMark = '';
  errors.liveStreamLink = '';

  // Validate Arabic Name
  errors.arName = validateRequired(formData.arName, 'اسم الدورة حقل مطلوب') ||
                  validateLength(formData.arName, 5, 100, 'اسم الدورة');

  // Validate English Name
  errors.enName = validateRequired(formData.enName, 'اسم الدورة حقل مطلوب') ||
                  validateLength(formData.enName, 5, 100, 'اسم الدورة');

  // Validate Course Category
  errors.courseCategoryId = validateRequired(formData.courseCategoryId, 'القسم حقل مطلوب');

  // Validate Total Minutes
  errors.totalMinutes = validateNumber(formData.totalMinutes, 0, 'عدد الدقائق المطلوبة حقل مطلوب');

  // Validate Image URL
  errors.image = validateLength(formData.image, 0, 100, 'رابط الصورة');

  // Validate Introductory Video URL
  errors.introductoryVideo = validateLength(formData.introductoryVideo, 0, 50, 'رابط الفيديو التعريفي');

  // Validate Flyer URL
  errors.flyer = validateLength(formData.flyer, 0, 100, 'رابط النشرة');

  // Validate PDF File URL
  errors.filePdf = validateLength(formData.filePdf, 0, 250, 'رابط ملف PDF');

  // Validate Effort Description
  errors.effort = validateLength(formData.effort, 0, 100, 'الوصف طويل');

  // Validate Course Fees
  errors.courseFees = validateNumber(formData.courseFees, 0, 'رسوم الدورة يجب ان تكون موجبة');

  // Validate Certificate Cost
  errors.certificateCost = validateNumber(formData.certificateCost, 0, 'رسوم الشهادة يجب ان تكون موجبة');

  // Validate Overview
  errors.overview = validateLength(formData.overview, 0, 5000, 'نظرة عامة طويلة') ||
                    validateRequired(formData.overview, 'نظرة عامة حقل مطلوب');

  // Validate Introduction
  errors.introduction = validateLength(formData.introduction, 0, 500, 'مقدمة طويلة');

  // Validate Learning Outcomes
  errors.learningOutcomes = validateLength(formData.learningOutcomes, 0, 5000, 'مخرجات التعلم طويلة');

  // Validate Requirements
  errors.requirements = validateLength(formData.requirements, 0, 5000, 'متطلبات طويلة');

  // Validate Tags
  errors.tags = validateLength(formData.tags, 0, 100, 'تاج طويل');

  // Validate Target Students
  errors.targetStudents = validateLength(formData.targetStudents, 0, 5000, 'الطلاب المستهدفون طويل');

  // Validate Important Dates
  errors.importantDates = validateLength(formData.importantDates, 0, 100, 'التواريخ المهمة طويلة');

  // Validate Language
  // errors.language = validateRequired(formData.language, 'اللغة حقل مطلوب');

  // Validate Access Password
  errors.accessPassword = validateLength(formData.accessPassword, 0, 100, 'كلمة السر طويلة');

  // Validate Passing Mark
  errors.passingMark = validateNumber(formData.passingMark, 0, 'درجة النجاح يجب أن تكون موجبة');

  // Validate Live Stream Link
  errors.liveStreamLink = validateLength(formData.liveStreamLink, 0, 100, 'رابط البث المباشر');

  // Return false if any error exists
  return !Object.values(errors).some(error => error);
};
