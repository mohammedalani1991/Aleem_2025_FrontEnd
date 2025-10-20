import * as yup from 'yup';

export const courseValidationSchema = yup.object().shape({
  arName: yup.string()
    .required('اسم الدورة حقل مطلوب')
    .min(5, 'MinMaxTextFieldError')
    .max(100, 'MinMaxTextFieldError'), // Arabic course name length between 5 and 100 characters

  enName: yup.string()
  .required('اسم الدورة حقل مطلوب')
    .min(5, 'MinMaxTextFieldError')
    .max(100, 'MinMaxTextFieldError'), // English course name length between 5 and 100 characters

  courseCategoryId: yup.number()
    .required('القسم حقل مطلوب'), // Required Course Category

  applicationUserId: yup.string()
  .nullable()

    .max(450), // Max length for user ID

  // startingDate: yup.date()
  //   .required('تاريخ البدء مطلوب'), // Start date required

  // dateOfRecord: yup.date()
  //   .required('تاريخ  مطلوب'), // Start date required
    
  // endingDate: yup.date()
  //   .required('تاريخ الإنتهاء مطلوب'), // End date required

  // lastUpdate: yup.date()
  //   .required('تاريخ الإنتهاء مطلوب'), // End date required

  totalMinutes: yup.number()
    .required('عدد الدقائق المطلوبة حقل مطلوب'), // Required total minutes for course

  image: yup.string()
    .max(100, 'MinMaxTextFieldError')
    , // Image URL validation

  introductoryVideo: yup.string()
    .max(50, 'MinMaxTextFieldError')
    , // Introductory video URL

  flyer: yup.string()
    .max(100, 'MinMaxTextFieldError')
    , // Flyer URL validation

  filePdf: yup.string()
    .max(250, 'MinMaxTextFieldError')
    , // PDF file URL validation

  effort: yup.string()
    .max(100, 'العنوان طويل'), // Effort description max length

  isPaid: yup.boolean(), // Course fee status

  courseFees: yup.number()
    .min(0, 'رسوم الدورة يجب ان تكون موجبة'), // Non-negative course fee

  certificateCost: yup.number()
    .min(0, 'رسوم الشهادة يجب ان تكون موجبة'), // Non-negative certificate cost

  overview: yup.string()
    .max(5000, 'MinMaxTextFieldError'), // Course overview max length

  introduction: yup.string()
    .max(500, 'MinMaxTextFieldError'), // Introduction max length

  learningOutcomes: yup.string()
    .max(5000, 'MinMaxTextFieldError'), // Learning outcomes max length

  requirements: yup.string()
    .max(5000, 'MinMaxTextFieldError'), // Requirements max length

  tags: yup.string()
    .max(100, 'MinMaxTextFieldError'), // Tags max length

  targetStudents: yup.string()
    .max(5000, 'MinMaxTextFieldError'), // Target students max length

  importantDates: yup.string()
  .nullable()
  .min(0) // Passing mark validation
    .max(100, 'عدد الحروف يجب أن يكون أقل من 100 حرف'),

  language: yup.number()
    .required('اللغة حقل مطلوب'), // Required language field

  isPrerecorded: yup.boolean(), // Pre-recorded status

  isDeleted: yup.boolean(), // Deleted status

  isHidden: yup.boolean(), // Hidden status

  isReported: yup.boolean(), // Reported status

  isPrivate: yup.boolean(), // Private status

  accessPassword: yup.string()
    .max(100, 'MinMaxTextFieldError'), // Password max length

  passingMark: yup.number()
    .min(0, 'درجة النجاح يجب أن تكون موجبة'), // Passing mark validation

  liveStreamLink: yup.string()
    .max(100, 'MinMaxTextFieldError')
    , // Live stream link validation
});
