// ==========================================
// BACKEND MODELS FOR HOME PAGE SECTIONS
// ==========================================

using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CleanDotNet8.Models
{
    // ==========================================
    // 1. TESTIMONIAL MODEL
    // ==========================================
    public class Testimonial
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string StudentName { get; set; }

        [MaxLength(500)]
        public string? StudentImage { get; set; } // URL or file path to student image

        [Required]
        [MaxLength(200)]
        public string CourseName { get; set; }

        [Range(1, 5)]
        public int Rating { get; set; } // 1 to 5 stars

        [Required]
        [MaxLength(1000)]
        public string Review { get; set; } // The testimonial text

        public DateTime ReviewDate { get; set; } = DateTime.Now;

        public bool IsApproved { get; set; } = false; // Only show approved testimonials

        public bool IsActive { get; set; } = true; // Soft delete flag

        public int DisplayOrder { get; set; } = 0; // For controlling display order

        // Optional: Link to actual course and user if you have those tables
        public int? CourseId { get; set; }
        public string? UserId { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime? UpdatedAt { get; set; }
    }


    // ==========================================
    // 2. PARTNER/DONOR MODEL
    // ==========================================
    public class Partner
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Name { get; set; } // Partner/Organization name

        [Required]
        [MaxLength(500)]
        public string LogoUrl { get; set; } // URL or file path to logo image

        [MaxLength(500)]
        public string? WebsiteUrl { get; set; } // Partner's website

        [MaxLength(1000)]
        public string? Description { get; set; } // Optional description

        public bool IsActive { get; set; } = true;

        public int DisplayOrder { get; set; } = 0; // For controlling display order

        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public DateTime? UpdatedAt { get; set; }
    }


    // ==========================================
    // 3. PLATFORM STATISTICS MODEL
    // ==========================================
    public class PlatformStatistic
    {
        [Key]
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string StatisticKey { get; set; } // e.g., "TotalStudents", "TotalCourses", "Graduates", "Instructors"

        [Required]
        public int Value { get; set; } // The numeric value

        [MaxLength(100)]
        public string? Icon { get; set; } // Icon name or SVG path (optional)

        [MaxLength(200)]
        public string? EnLabel { get; set; } // English label (e.g., "Active Students")

        [MaxLength(200)]
        public string? ArLabel { get; set; } // Arabic label (e.g., "الطلاب النشطون")

        public bool IsActive { get; set; } = true;

        public int DisplayOrder { get; set; } = 0;

        public DateTime LastUpdated { get; set; } = DateTime.Now;
    }


    // ==========================================
    // ALTERNATIVE: AUTO-CALCULATED STATISTICS
    // ==========================================
    // If you prefer to calculate statistics automatically from your database,
    // you can use this DTO instead of storing them in a table:

    public class PlatformStatisticsDto
    {
        public int TotalStudents { get; set; }
        public int TotalCourses { get; set; }
        public int Graduates { get; set; }
        public int Instructors { get; set; }
    }


    // ==========================================
    // DTOs FOR API RESPONSES
    // ==========================================

    public class TestimonialDto
    {
        public int Id { get; set; }
        public string StudentName { get; set; }
        public string StudentImage { get; set; }
        public string CourseName { get; set; }
        public int Rating { get; set; }
        public string Review { get; set; }
        public DateTime ReviewDate { get; set; }
    }

    public class PartnerDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string LogoUrl { get; set; }
        public string WebsiteUrl { get; set; }
    }

    public class StatisticDto
    {
        public string Key { get; set; }
        public int Value { get; set; }
        public string EnLabel { get; set; }
        public string ArLabel { get; set; }
    }
}


// ==========================================
// SUGGESTED API ENDPOINTS
// ==========================================

/*
 * You'll need to create these endpoints in your controller:
 *
 * 1. TESTIMONIALS
 *    GET /api/testimonials - Get all approved testimonials
 *    GET /api/testimonials/{id} - Get specific testimonial
 *    POST /api/testimonials - Create new testimonial (requires auth)
 *    PUT /api/testimonials/{id} - Update testimonial (requires admin)
 *    DELETE /api/testimonials/{id} - Delete testimonial (requires admin)
 *    PUT /api/testimonials/{id}/approve - Approve testimonial (requires admin)
 *
 * 2. PARTNERS
 *    GET /api/partners - Get all active partners
 *    GET /api/partners/{id} - Get specific partner
 *    POST /api/partners - Create partner (requires admin)
 *    PUT /api/partners/{id} - Update partner (requires admin)
 *    DELETE /api/partners/{id} - Delete partner (requires admin)
 *
 * 3. STATISTICS
 *    GET /api/statistics - Get all platform statistics
 *    PUT /api/statistics/{key} - Update specific statistic (requires admin)
 *
 *    OR if using auto-calculated approach:
 *    GET /api/statistics/platform - Get calculated platform statistics
 */


// ==========================================
// SAMPLE CONTROLLER METHODS
// ==========================================

/*
// TestimonialsController.cs
[HttpGet]
public async Task<IActionResult> GetTestimonials()
{
    var testimonials = await _context.Testimonials
        .Where(t => t.IsApproved && t.IsActive)
        .OrderBy(t => t.DisplayOrder)
        .ThenByDescending(t => t.ReviewDate)
        .Select(t => new TestimonialDto
        {
            Id = t.Id,
            StudentName = t.StudentName,
            StudentImage = t.StudentImage,
            CourseName = t.CourseName,
            Rating = t.Rating,
            Review = t.Review,
            ReviewDate = t.ReviewDate
        })
        .ToListAsync();

    return Ok(testimonials);
}

// PartnersController.cs
[HttpGet]
public async Task<IActionResult> GetPartners()
{
    var partners = await _context.Partners
        .Where(p => p.IsActive)
        .OrderBy(p => p.DisplayOrder)
        .Select(p => new PartnerDto
        {
            Id = p.Id,
            Name = p.Name,
            LogoUrl = p.LogoUrl,
            WebsiteUrl = p.WebsiteUrl
        })
        .ToListAsync();

    return Ok(partners);
}

// StatisticsController.cs - AUTO-CALCULATED APPROACH
[HttpGet("platform")]
public async Task<IActionResult> GetPlatformStatistics()
{
    var stats = new PlatformStatisticsDto
    {
        TotalStudents = await _context.Users.CountAsync(u => u.Role == "Student"),
        TotalCourses = await _context.Courses.CountAsync(c => c.IsActive),
        Graduates = await _context.Enrollments.CountAsync(e => e.IsCompleted),
        Instructors = await _context.Users.CountAsync(u => u.Role == "Instructor")
    };

    return Ok(stats);
}

// OR - STORED STATISTICS APPROACH
[HttpGet]
public async Task<IActionResult> GetStatistics()
{
    var statistics = await _context.PlatformStatistics
        .Where(s => s.IsActive)
        .OrderBy(s => s.DisplayOrder)
        .Select(s => new StatisticDto
        {
            Key = s.StatisticKey,
            Value = s.Value,
            EnLabel = s.EnLabel,
            ArLabel = s.ArLabel
        })
        .ToListAsync();

    return Ok(statistics);
}
*/


// ==========================================
// DATABASE MIGRATION COMMANDS
// ==========================================

/*
After adding these models to your Models folder, run:

1. Add migration:
   dotnet ef migrations add AddHomePageSections

2. Update database:
   dotnet ef database update

3. Seed initial data (optional - add to ApplicationDbContext or create a seeder)
*/
