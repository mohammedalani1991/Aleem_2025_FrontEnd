using System;
using System.ComponentModel.DataAnnotations;

namespace CleanDotNet8.Models
{
    public class Testimonial
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string StudentName { get; set; }

        [MaxLength(500)]
        public string? StudentImage { get; set; }

        [Required]
        [MaxLength(200)]
        public string CourseName { get; set; }

        [Range(1, 5)]
        public int Rating { get; set; }

        [Required]
        [MaxLength(1000)]
        public string Review { get; set; }

        public DateTime ReviewDate { get; set; }

        public bool IsApproved { get; set; }

        public bool IsActive { get; set; }

        public int DisplayOrder { get; set; }

        public int? CourseId { get; set; }

        public string? UserId { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime? UpdatedAt { get; set; }
    }

    public class Partner
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Name { get; set; }

        [Required]
        [MaxLength(500)]
        public string LogoUrl { get; set; }

        [MaxLength(500)]
        public string? WebsiteUrl { get; set; }

        [MaxLength(1000)]
        public string? Description { get; set; }

        public bool IsActive { get; set; }

        public int DisplayOrder { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime? UpdatedAt { get; set; }
    }

    public class PlatformStatistic
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(100)]
        public string StatisticKey { get; set; }

        [Required]
        public int Value { get; set; }

        [MaxLength(100)]
        public string? Icon { get; set; }

        [MaxLength(200)]
        public string? EnLabel { get; set; }

        [MaxLength(200)]
        public string? ArLabel { get; set; }

        public bool IsActive { get; set; }

        public int DisplayOrder { get; set; }

        public DateTime LastUpdated { get; set; }
    }
}
