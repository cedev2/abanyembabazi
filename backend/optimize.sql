-- Optimization Script for Abanyembabazi Database
-- This script adds indexes to frequently searched columns to improve performance

USE abanyembabazi;

-- Projects
ALTER TABLE Project ADD INDEX idx_project_title (title);
ALTER TABLE Project ADD INDEX idx_project_status (status);
ALTER TABLE Project ADD INDEX idx_project_category (category);
ALTER TABLE Project ADD FULLTEXT idx_project_desc (description);

-- Staff
ALTER TABLE Staff ADD INDEX idx_staff_name (full_name);
ALTER TABLE Staff ADD INDEX idx_staff_role (role);

-- Events
ALTER TABLE Event ADD INDEX idx_event_title (title);
ALTER TABLE Event ADD INDEX idx_event_date (date);
ALTER TABLE Event ADD INDEX idx_event_status (status);

-- Blog Posts
ALTER TABLE BlogPost ADD INDEX idx_blog_title (title);
ALTER TABLE BlogPost ADD INDEX idx_blog_status (status);
ALTER TABLE BlogPost ADD INDEX idx_blog_slug (slug);
ALTER TABLE BlogPost ADD FULLTEXT idx_blog_content (content, excerpt);

-- Volunteer Applications
ALTER TABLE VolunteerApplication ADD INDEX idx_vol_name (name);
ALTER TABLE VolunteerApplication ADD INDEX idx_vol_email (email);
ALTER TABLE VolunteerApplication ADD INDEX idx_vol_status (status);
ALTER TABLE VolunteerApplication ADD FULLTEXT idx_vol_message (message, skills);

-- Partner Applications
ALTER TABLE PartnerApplication ADD INDEX idx_partner_name (name);
ALTER TABLE PartnerApplication ADD INDEX idx_partner_email (email);
ALTER TABLE PartnerApplication ADD INDEX idx_partner_status (status);
ALTER TABLE PartnerApplication ADD FULLTEXT idx_partner_details (details);

-- Donations
ALTER TABLE Donation ADD INDEX idx_donation_donor (donor_name);
ALTER TABLE Donation ADD INDEX idx_donation_email (email);
ALTER TABLE Donation ADD INDEX idx_donation_status (status);

-- Testimonials
ALTER TABLE Testimonial ADD INDEX idx_testimonial_author (author);
ALTER TABLE Testimonial ADD INDEX idx_testimonial_status (status);
