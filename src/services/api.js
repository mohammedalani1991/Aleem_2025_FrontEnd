import { axiosInstance, authAxiosInstance } from './axiosInstance'; // Import the axios instance

export default {
  // Courses
  getCourses() {
    return axiosInstance.get('/course'); // Use axiosInstance for API requests
  },
  getCourse(id) {
    return axiosInstance.get(`/course/${id}`);
  },
  deleteCourse(id) {
    return axiosInstance.delete(`/course/${id}`);
  },
  uploadCourseImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/course/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  uploadCourseFlyer(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/course/upload-flyer', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  createCourse(course) {
    return axiosInstance.post('/course', course);
  },
  updateCourse(course) {
    return axiosInstance.put(`/course/${course.id}`, course);
  },
  getCategoriesWithCourses(){
    return axiosInstance.get("/course/categories-with-courses");
  },

  // Course Categories
  getCategories() {
    return axiosInstance.get('/CourseCategory');
  },
  getCategory(id) {
    return axiosInstance.get(`/CourseCategory/${id}`);
  },
  getCategoryWithCourses(id) {
    return axiosInstance.get(`/CourseCategory/${id}/courses`);
  },
  deleteCategory(id) {
    return axiosInstance.delete(`/CourseCategory/${id}`);
  },
  uploadCategoryImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/CourseCategory/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  createCategory(category) {
    return axiosInstance.post('/CourseCategory', category);
  },
  createCategoryWithFile(category, file) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('id', category.id || 0);
    formData.append('name', category.name || '');
    formData.append('enName', category.enName || '');
    formData.append('image', category.image || '');
    formData.append('isActive', category.isActive !== undefined ? category.isActive : true);

    return axiosInstance.post('/CourseCategory', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  updateCategory(category) {
    return axiosInstance.put(`/coursecategory/${category.id}`, category);
  },
  updateCategoryWithFile(id, category, file) {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('id', category.id || id);
    formData.append('name', category.name || '');
    formData.append('enName', category.enName || '');
    formData.append('image', category.image || '');
    formData.append('isActive', category.isActive !== undefined ? category.isActive : true);

    return axiosInstance.put(`/coursecategory/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  // Enums
  getLanguages() {
    return axiosInstance.get('/enums/languages');
  },
  getCertificates() {
    return axiosInstance.get('/enums/certificates');
  },
  getContentTypes(){
    return axiosInstance.get('/enums/contenttypes');
  },
  
  // Roles
  getRoles() {
    return authAxiosInstance.get('/roles');
  },
  deleteRole(id) {
    return authAxiosInstance.delete(`/roles/${id}`);
  },
  createRole(role) {
    return authAxiosInstance.post('/roles', role);
  },
  getUsersInRole(roleName) {
    return authAxiosInstance.get(`/roles/${roleName}/users`);
  },
  addUserToRole(roleName, userId) {
    return authAxiosInstance.post(`/roles/${roleName}/users/${userId}`);
  },
  removeUserFromRole(roleName, userId) {
    return authAxiosInstance.delete(`/roles/${roleName}/users/${userId}`);
  },


  //chapters
  getChapters() {
    return axiosInstance.get('/coursechapter');
  },
  getChapter(id) {
    return axiosInstance.get(`/coursechapter/${id}`);
  },
  getCourseChapters(courseId) {
    return axiosInstance.get(`/coursechapter/course/${courseId}`);
  },
  deleteChapter(id) {
    return axiosInstance.delete(`/coursechapter/${id}`);
  },
  createChapter(chapter) {
    return axiosInstance.post('/coursechapter', chapter);
  },
  updateChapter(chapter) {
    return axiosInstance.put(`/coursechapter/${chapter.id}`, chapter);
  },


  //contents:
  getCourseChapterContent(){
    return axiosInstance.get('/coursechaptercontent');
  },
  getChapterContent(id) {
    return axiosInstance.get(`/coursechaptercontent/${id}`);
  },
  getChapterContents(chapterId) {
    return axiosInstance.get(`/coursechaptercontent/chapter/${chapterId}`);
  },
  deleteCourseChapterContent(id) {
    return axiosInstance.delete(`/coursechaptercontent/${id}`);
  },
  createCourseChapterContent(content, file) {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('id', content.id || '00000000-0000-0000-0000-000000000000');
    formData.append('title', content.title || '');
    formData.append('description', content.description || '');
    formData.append('indx', content.indx || 0);
    formData.append('filePath', content.filePath || '');
    formData.append('contentType', content.contentType || 0);
    formData.append('courseChapterId', content.courseChapterId || '00000000-0000-0000-0000-000000000000');
    formData.append('duration', content.duration || '');
    formData.append('isFree', content.isFree !== undefined ? content.isFree : false);
    formData.append('isDownloadable', content.isDownloadable !== undefined ? content.isDownloadable : false);
    formData.append('isDeleted', content.isDeleted !== undefined ? content.isDeleted : false);
    formData.append('ishidden', content.ishidden !== undefined ? content.ishidden : false);
    formData.append('isReported', content.isReported !== undefined ? content.isReported : false);
    return axiosInstance.post('/coursechaptercontent', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  updateCourseChapterContent(content, file) {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('id', content.id);
    formData.append('title', content.title || '');
    formData.append('description', content.description || '');
    formData.append('indx', content.indx || 0);
    formData.append('filePath', content.filePath || '');
    formData.append('contentType', content.contentType || 0);
    formData.append('courseChapterId', content.courseChapterId || '00000000-0000-0000-0000-000000000000');
    formData.append('duration', content.duration || '');
    formData.append('isFree', content.isFree !== undefined ? content.isFree : false);
    formData.append('isDownloadable', content.isDownloadable !== undefined ? content.isDownloadable : false);
    formData.append('isDeleted', content.isDeleted !== undefined ? content.isDeleted : false);
    formData.append('ishidden', content.ishidden !== undefined ? content.ishidden : false);
    formData.append('isReported', content.isReported !== undefined ? content.isReported : false);
    return axiosInstance.put(`/coursechaptercontent/${content.id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  uploadContentFile(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/coursechaptercontent/upload-file', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  //instructors:
  getCourseInstructor(){
    return axiosInstance.get('/courseinstructor');
  },
  deleteCourseInstructor(id) {
    return axiosInstance.delete(`/courseinstructor/${id}`);
  },
  createCourseInstructor(instructor) {
    return axiosInstance.post('/courseinstructor', instructor);
  },
  updateCourseInstructor(instructor) {
    return axiosInstance.put(`/courseinstructor/${instructor.id}`, instructor);
  },

  // Course Registrations
  getCourseRegistrations() {
    return axiosInstance.get('/courseregistration');
  },
  getCourseRegistration(id) {
    return axiosInstance.get(`/courseregistration/${id}`);
  },
  getUserCourseRegistrations(userId) {
    return axiosInstance.get(`/courseregistration/user/${userId}`);
  },
  getCourseRegisterationsByCourse(courseId) {
    return axiosInstance.get(`/courseregistration/course/${courseId}`);
  },
  getUserCourseRegistration(userId, courseId) {
    return axiosInstance.get(`/courseregistration/user/${userId}/course/${courseId}`);
  },
  createCourseRegistration(registration) {
    return axiosInstance.post('/courseregistration', registration);
  },
  updateCourseRegistration(id, registration) {
    return axiosInstance.put(`/courseregistration/${id}`, registration);
  },
  updatePaymentStatus(id, isPayed) {
    return axiosInstance.patch(`/courseregistration/${id}/payment`, isPayed, {
      headers: { 'Content-Type': 'application/json' }
    });
  },
  updateExamStatus(id, isPassedExam) {
    return axiosInstance.patch(`/courseregistration/${id}/exam`, isPassedExam, {
      headers: { 'Content-Type': 'application/json' }
    });
  },
  updateTimeStatus(id, userSpentTime) {
    return axiosInstance.patch(`/courseregistration/${id}/time`, userSpentTime, {
      headers: { 'Content-Type': 'application/json' }
    });
  },
  deleteCourseRegistration(id) {
    return axiosInstance.delete(`/courseregistration/${id}`);
  },


  //contact us
  getInqueries(){
    return axiosInstance.get('/contactinquiry');
  },
  getContactInquiries(){
    return axiosInstance.get('/contactinquiry');
  },
  createInquery(inquery) {
    return axiosInstance.post('/contactinquiry', inquery);
  },
  updateContactInquiry(id, updates) {
    return axiosInstance.patch(`/contactinquiry/${id}`, updates);
  },
  deleteContactInquiry(id) {
    return axiosInstance.delete(`/contactinquiry/${id}`);
  },

  // Instructors (alias for compatibility)
  getInstructors() {
    return axiosInstance.get('/courseinstructor');
  },

  // Contents (alias for compatibility)
  getContents() {
    return axiosInstance.get('/coursechaptercontent');
  },

  // Users (if available on backend)
  getUsers() {
    return authAxiosInstance.get('/auth/users', { skipAuthRedirect: true })
      .catch(() => ({ data: { result: { users: [], totalCount: 0 } } }));
  },
  getUser(id) {
    return authAxiosInstance.get(`/auth/users/${id}`, { skipAuthRedirect: true })
      .catch(() => ({ data: { result: { enName: 'Admin', arName: 'مسؤول' } } }));
  },

  // Auth API endpoints
  changePassword(email, currentPassword, newPassword) {
    return authAxiosInstance.post('/auth/change-password', null, {
      params: {
        email,
        currentPassword,
        newPassword
      }
    });
  },

  // User Management (AuthAPI endpoints)
  getAllUsers(page = 1, pageSize = 10, searchQuery = '') {
    return authAxiosInstance.get('/auth/users', {
      params: { page, pageSize, searchQuery }
    });
  },
  getUserById(id) {
    return authAxiosInstance.get(`/auth/users/${id}`);
  },
  updateUser(id, userData) {
    return authAxiosInstance.put(`/auth/users/${id}`, userData);
  },
  deleteUser(id) {
    return authAxiosInstance.delete(`/auth/users/${id}`);
  },
  toggleUserStatus(id) {
    return authAxiosInstance.post(`/auth/users/${id}/toggle-status`);
  },
  getUserRolesById(id) {
    return authAxiosInstance.get(`/auth/users/${id}/roles`);
  },

  // Debug endpoints
  getMyTokenClaims() {
    return authAxiosInstance.get('/auth/debug/claims');
  },
  assignAdminRoleToMe() {
    return authAxiosInstance.post('/auth/debug/assign-admin-role');
  },

  // Partners
  getPartners() {
    return axiosInstance.get('/partners');
  },
  getPartner(id) {
    return axiosInstance.get(`/partners/${id}`);
  },
  createPartner(partner) {
    return axiosInstance.post('/partners', partner);
  },
  updatePartner(id, partner) {
    return axiosInstance.put(`/partners/${id}`, partner);
  },
  deletePartner(id) {
    return axiosInstance.delete(`/partners/${id}`);
  },
  uploadPartnerLogo(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/partners/upload-logo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  // Create partner with file upload
  createPartnerWithFile(partner, file) {
    const formData = new FormData();
    formData.append('file', file);
    // Append partner fields without prefix - ASP.NET Core will bind them to Partner model
    formData.append('id', partner.id || 0);
    formData.append('name', partner.name || '');
    formData.append('enName', partner.enName || '');
    formData.append('description', partner.description || '');
    formData.append('enDescription', partner.enDescription || '');
    formData.append('logoUrl', partner.logoUrl || '');
    formData.append('websiteUrl', partner.websiteUrl || '');
    formData.append('isActive', partner.isActive !== undefined ? partner.isActive : true);
    formData.append('displayOrder', partner.displayOrder || 0);

    return axiosInstance.post('/partners', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  // Update partner with file upload
  updatePartnerWithFile(id, partner, file) {
    const formData = new FormData();
    formData.append('file', file);
    // Append partner fields without prefix - ASP.NET Core will bind them to Partner model
    formData.append('id', partner.id || id);
    formData.append('name', partner.name || '');
    formData.append('enName', partner.enName || '');
    formData.append('description', partner.description || '');
    formData.append('enDescription', partner.enDescription || '');
    formData.append('logoUrl', partner.logoUrl || '');
    formData.append('websiteUrl', partner.websiteUrl || '');
    formData.append('isActive', partner.isActive !== undefined ? partner.isActive : true);
    formData.append('displayOrder', partner.displayOrder || 0);

    return axiosInstance.put(`/partners/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  // Testimonials
  getTestimonials() {
    return axiosInstance.get('/testimonials');
  },
  getTestimonial(id) {
    return axiosInstance.get(`/testimonials/${id}`);
  },
  createTestimonial(testimonial) {
    return axiosInstance.post('/testimonials', testimonial);
  },
  updateTestimonial(id, testimonial) {
    return axiosInstance.put(`/testimonials/${id}`, testimonial);
  },
  deleteTestimonial(id) {
    return axiosInstance.delete(`/testimonials/${id}`);
  },
  uploadStudentImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post('/testimonials/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  // Create testimonial with file upload
  createTestimonialWithFile(testimonial, file) {
    const formData = new FormData();
    formData.append('file', file);
    // Append testimonial fields without prefix - ASP.NET Core will bind them to Testimonial model
    formData.append('id', testimonial.id || 0);
    formData.append('studentName', testimonial.studentName || '');
    formData.append('enStudentName', testimonial.enStudentName || '');
    formData.append('studentImage', testimonial.studentImage || '');
    formData.append('courseName', testimonial.courseName || '');
    formData.append('enCourseName', testimonial.enCourseName || '');
    formData.append('rating', testimonial.rating || 5);
    formData.append('review', testimonial.review || '');
    formData.append('enReview', testimonial.enReview || '');
    formData.append('isActive', testimonial.isActive !== undefined ? testimonial.isActive : true);

    return axiosInstance.post('/testimonials', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  // Update testimonial with file upload
  updateTestimonialWithFile(id, testimonial, file) {
    const formData = new FormData();
    formData.append('file', file);
    // Append testimonial fields without prefix - ASP.NET Core will bind them to Testimonial model
    formData.append('id', testimonial.id || id);
    formData.append('studentName', testimonial.studentName || '');
    formData.append('enStudentName', testimonial.enStudentName || '');
    formData.append('studentImage', testimonial.studentImage || '');
    formData.append('courseName', testimonial.courseName || '');
    formData.append('enCourseName', testimonial.enCourseName || '');
    formData.append('rating', testimonial.rating || 5);
    formData.append('review', testimonial.review || '');
    formData.append('enReview', testimonial.enReview || '');
    formData.append('isActive', testimonial.isActive !== undefined ? testimonial.isActive : true);

    return axiosInstance.put(`/testimonials/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },

  // Platform Statistics
  getPlatformStatistics() {
    return axiosInstance.get('/platformstatistics');
  },
  getPlatformStatistic(id) {
    return axiosInstance.get(`/platformstatistics/${id}`);
  },
  createPlatformStatistic(statistic) {
    return axiosInstance.post('/platformstatistics', statistic);
  },
  updatePlatformStatistic(id, statistic) {
    return axiosInstance.put(`/platformstatistics/${id}`, statistic);
  },
  deletePlatformStatistic(id) {
    return axiosInstance.delete(`/platformstatistics/${id}`);
  },

  // Website Settings
  getWebsiteSettings() {
    return axiosInstance.get('/websitesettings');
  },
  updateWebsiteSettings(id, settings) {
    return axiosInstance.put(`/websitesettings/${id}`, settings);
  },

  // Team Members
  getTeamMembers() {
    return axiosInstance.get('/teammembers');
  },
  getTeamMember(id) {
    return axiosInstance.get(`/teammembers/${id}`);
  },
  createTeamMember(teamMember) {
    return axiosInstance.post('/teammembers', teamMember);
  },
  updateTeamMember(id, teamMember) {
    return axiosInstance.put(`/teammembers/${id}`, teamMember);
  },
  deleteTeamMember(id) {
    return axiosInstance.delete(`/teammembers/${id}`);
  },

  // Gallery
  getGalleryItems(params) {
    return axiosInstance.get('/gallery', { params });
  },
  getGalleryItem(id) {
    return axiosInstance.get(`/gallery/${id}`);
  },
  uploadGalleryImage(file, metadata = {}) {
    const formData = new FormData();
    formData.append('file', file);
    if (metadata.title) formData.append('title', metadata.title);
    if (metadata.altText) formData.append('altText', metadata.altText);
    if (metadata.category) formData.append('category', metadata.category);
    return axiosInstance.post('/gallery/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  uploadMultipleGalleryImages(files, category = 'general') {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });
    formData.append('category', category);
    return axiosInstance.post('/gallery/upload-multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  },
  updateGalleryItem(id, data) {
    return axiosInstance.put(`/gallery/${id}`, data);
  },
  deleteGalleryItem(id) {
    return axiosInstance.delete(`/gallery/${id}`);
  },

};
