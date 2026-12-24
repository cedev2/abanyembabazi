-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 26, 2026 at 01:59 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `abanyembabazi`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `status` varchar(20) DEFAULT 'Active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`id`, `email`, `password`, `created_at`) VALUES
(1, 'abanyembabazi@gmail.com', '123456789', '2026-04-26 06:44:42');

-- --------------------------------------------------------

--
-- Table structure for table `blogpost`
--

CREATE TABLE `blogpost` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `excerpt` text DEFAULT NULL,
  `content` text DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `author` varchar(255) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Published',
  `published_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `donation`
--

CREATE TABLE `donation` (
  `id` int(11) NOT NULL,
  `donor_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `currency` varchar(10) DEFAULT 'RWF',
  `payment_method` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `donation`
--

INSERT INTO `donation` (`id`, `donor_name`, `email`, `phone`, `amount`, `currency`, `payment_method`, `message`, `status`, `created_at`) VALUES
(1, 'Nibishaka Cedrick', 'cedrickrwa@gmail.com', '0791801839', 50000.00, 'RWF', 'USSD', 'support', 'Confirmed', '2026-04-26 08:38:51');

-- --------------------------------------------------------

--
-- Table structure for table `event`
--

CREATE TABLE `event` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `date` date DEFAULT NULL,
  `time` varchar(50) DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Upcoming'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `partnerapplication`
--

CREATE TABLE `partnerapplication` (
  `id` int(11) NOT NULL,
  `type` varchar(50) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `details` text DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Pending',
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `partnerapplication`
--

INSERT INTO `partnerapplication` (`id`, `type`, `name`, `email`, `phone`, `details`, `status`, `admin_notes`, `created_at`) VALUES
(1, 'Partnership', 'Nibishaka Cedrick', 'cedrickrwa@gmail.com', NULL, 'support\n\nPhone: 07918-1839\nType: NGO Collaboration', 'Approved', NULL, '2026-04-26 08:50:28');

-- --------------------------------------------------------

--
-- Table structure for table `project`
--

CREATE TABLE `project` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) DEFAULT 'Other',
  `description` text DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `impact_count` int(11) DEFAULT 0,
  `status` varchar(50) DEFAULT 'Active',
  `link` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `project`
--

INSERT INTO `project` (`id`, `title`, `category`, `description`, `photo`, `impact_count`, `status`, `link`, `created_at`) VALUES
(1, 'Nutrition Assistance for Street Children', 'Street Children', 'Provides weekly nutritious meals to over 200 street children in Kigali, along with registration and care tracking.', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', 200, 'Active', NULL, '2026-04-26 06:44:42'),
(2, 'Hospital Mother Support Program', 'Hospital Care', 'Supports over 1,511 mothers and newborns in partnered hospitals with baby supplies and emotional support.', 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80', 1511, 'Active', NULL, '2026-04-26 06:44:42'),
(3, 'Hospital Meals for Patients', 'Hospital Care', 'Delivers meals to approximately 3,000 vulnerable patients across 12 hospitals.', 'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=800&q=80', 3000, 'Active', NULL, '2026-04-26 06:44:42'),
(4, 'Home Birth Post-Natal Care', 'Hospital Care', 'Outreach programs for mothers who gave birth at home without medical assistance.', 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', 85, 'Active', NULL, '2026-04-26 06:44:42');

-- --------------------------------------------------------

--
-- Table structure for table `sitesettings`
--

CREATE TABLE `sitesettings` (
  `id` int(11) NOT NULL,
  `site_name` varchar(255) DEFAULT 'Abanyembabazi Foundation',
  `hero_title` varchar(255) DEFAULT 'From Hope to Healing',
  `hero_subtitle` text DEFAULT NULL,
  `hero_image` varchar(255) DEFAULT NULL,
  `contact_email` varchar(255) DEFAULT NULL,
  `contact_phone` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `whatsapp_number` varchar(20) DEFAULT '250787069078',
  `ussd_code` varchar(50) DEFAULT '*182*8*1*999969#',
  `bank_account` varchar(100) DEFAULT '100219584557',
  `bank_name` varchar(255) DEFAULT 'Bank of Kigali',
  `account_name` varchar(255) DEFAULT 'Abanyembabazi',
  `about_text` text DEFAULT NULL,
  `mission_text` text DEFAULT NULL,
  `vision_text` text DEFAULT NULL,
  `facebook_url` varchar(255) DEFAULT NULL,
  `twitter_url` varchar(255) DEFAULT NULL,
  `instagram_url` varchar(255) DEFAULT NULL,
  `linkedin_url` varchar(255) DEFAULT NULL,
  `logo_url` varchar(255) DEFAULT NULL,
  `dashboard_visits` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `sitesettings`
--

INSERT INTO `sitesettings` (`id`, `site_name`, `hero_title`, `hero_subtitle`, `hero_image`, `contact_email`, `contact_phone`, `address`, `whatsapp_number`, `ussd_code`, `bank_account`, `bank_name`, `account_name`, `about_text`, `mission_text`, `vision_text`, `facebook_url`, `twitter_url`, `instagram_url`, `linkedin_url`, `logo_url`) VALUES
(1, 'Abanyembabazi Foundation', 'FROM HOPE TO HEALING', 'Restoring dignity and hope to vulnerable children, mothers, and families in Rwanda through hospital care, child welfare, and community health programs.', '/uploads/img_69ede1d462f844.12388275.jpg', 'info@abanyembabazi.org', NULL, NULL, '250787069078', '*182*8*1*999969#', '100219584557', 'Bank of Kigali', 'Abanyembabazi', 'Abanyembabazi is a non-profit organization dedicated to supporting the most vulnerable members of our society.', 'Our mission is to provide essential care and support to street children and hospital patients.', 'Our vision is a society where every child and mother has access to basic needs and quality care.', NULL, NULL, NULL, NULL, '/uploads/img_69ede1982536a4.97260717.png'),
(2, 'New Site Name', 'From Hope to Healing', NULL, NULL, NULL, NULL, NULL, '250787069078', '*182*8*1*999969#', '100219584557', 'Bank of Kigali', 'Abanyembabazi', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `staff`
--

CREATE TABLE `staff` (
  `id` int(11) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `role` varchar(255) DEFAULT NULL,
  `bio` text DEFAULT NULL,
  `quote` text DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `staff`
--

INSERT INTO `staff` (`id`, `full_name`, `role`, `bio`, `quote`, `photo`, `display_order`) VALUES
(1, 'Innocent Tuyishimire ', 'Founder', 'Thinker, Founder and President of NGOs Abanyembabazi in 2024', 'Legal Representative. charge of Education and partners', '/uploads/img_69edefccb4e482.86458595.jpeg', 1),
(2, 'UWIZEYIMANA Jeanne d\'Arc', 'Vice President', 'Vice president and counsel staff', 'Single Mothers in charge', '/uploads/img_69edefd9962a26.79635363.jpeg', 2),
(3, 'Marie Grace NYIRAHABIMANA', 'County Audit President', 'Christian of Methodiste Libre and Pediatric nurse of Kibungo Hospital charge of vulnerable patients.', 'Help children and Mothers birth ', '/uploads/img_69edefe724ba01.72361907.jpeg', 3),
(4, 'AYINKAMIYE Immaculee', 'County Treasurer', 'country treasurer and Project Management', 'Street children Advisor', '/uploads/img_69edeff59dcaa0.46646517.jpeg', 4),
(5, 'MUKARUKUNDO Clarisse', 'Staff Member', 'Country Director of Finance', 'Secretary General of Abanyembabazi', '/uploads/img_69edf00215c5e1.40288406.jpg', 5);

-- --------------------------------------------------------

--
-- Table structure for table `testimonial`
--

CREATE TABLE `testimonial` (
  `id` int(11) NOT NULL,
  `author` varchar(255) DEFAULT NULL,
  `content` text DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL,
  `photo` varchar(255) DEFAULT NULL,
  `display_order` int(11) DEFAULT 0,
  `status` varchar(50) DEFAULT 'Published'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `testimonial`
--

INSERT INTO `testimonial` (`id`, `author`, `content`, `role`, `photo`, `display_order`, `status`) VALUES
(1, 'Jean Damascene', 'Abanyembabazi saved my child when I had no food at the hospital. They are truly angels sent by God.', 'Beneficiary', NULL, 0, 'Published'),
(2, 'Claudine Umutoni', 'The postnatal care I received after my home birth was life-changing. They taught me how to care for my baby.', 'Teen Mother', NULL, 0, 'Published');

-- --------------------------------------------------------

--
-- Table structure for table `volunteerapplication`
--

CREATE TABLE `volunteerapplication` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `skills` text DEFAULT NULL,
  `availability` text DEFAULT NULL,
  `hours_per_week` varchar(50) DEFAULT NULL,
  `cv_url` varchar(255) DEFAULT NULL,
  `message` text DEFAULT NULL,
  `status` varchar(50) DEFAULT 'Pending',
  `admin_notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `volunteerapplication`
--

INSERT INTO `volunteerapplication` (`id`, `name`, `email`, `phone`, `skills`, `availability`, `hours_per_week`, `cv_url`, `message`, `status`, `admin_notes`, `created_at`) VALUES
(1, 'Nibishaka Cedrick', 'cedrickrwa@gmail.com', '0791801839', NULL, NULL, NULL, NULL, 'support\n\nOpportunity: Street Children Program\nSkills: h\nAvailability: Weekends', 'Accepted', NULL, '2026-04-26 08:41:12');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `blogpost`
--
ALTER TABLE `blogpost`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_blog_title` (`title`),
  ADD KEY `idx_blog_status` (`status`),
  ADD KEY `idx_blog_slug` (`slug`);
ALTER TABLE `blogpost` ADD FULLTEXT KEY `idx_blog_content` (`content`,`excerpt`);

--
-- Indexes for table `donation`
--
ALTER TABLE `donation`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_donation_donor` (`donor_name`),
  ADD KEY `idx_donation_email` (`email`),
  ADD KEY `idx_donation_status` (`status`);

--
-- Indexes for table `event`
--
ALTER TABLE `event`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_event_title` (`title`),
  ADD KEY `idx_event_date` (`date`),
  ADD KEY `idx_event_status` (`status`);

--
-- Indexes for table `partnerapplication`
--
ALTER TABLE `partnerapplication`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_partner_name` (`name`),
  ADD KEY `idx_partner_email` (`email`),
  ADD KEY `idx_partner_status` (`status`);
ALTER TABLE `partnerapplication` ADD FULLTEXT KEY `idx_partner_details` (`details`);

--
-- Indexes for table `project`
--
ALTER TABLE `project`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_project_title` (`title`),
  ADD KEY `idx_project_status` (`status`),
  ADD KEY `idx_project_category` (`category`);
ALTER TABLE `project` ADD FULLTEXT KEY `idx_project_desc` (`description`);

--
-- Indexes for table `sitesettings`
--
ALTER TABLE `sitesettings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `staff`
--
ALTER TABLE `staff`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_staff_name` (`full_name`),
  ADD KEY `idx_staff_role` (`role`);

--
-- Indexes for table `testimonial`
--
ALTER TABLE `testimonial`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_testimonial_author` (`author`),
  ADD KEY `idx_testimonial_status` (`status`);

--
-- Indexes for table `volunteerapplication`
--
ALTER TABLE `volunteerapplication`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_vol_name` (`name`),
  ADD KEY `idx_vol_email` (`email`),
  ADD KEY `idx_vol_status` (`status`);
ALTER TABLE `volunteerapplication` ADD FULLTEXT KEY `idx_vol_message` (`message`,`skills`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `blogpost`
--
ALTER TABLE `blogpost`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `donation`
--
ALTER TABLE `donation`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `event`
--
ALTER TABLE `event`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `partnerapplication`
--
ALTER TABLE `partnerapplication`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `project`
--
ALTER TABLE `project`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `sitesettings`
--
ALTER TABLE `sitesettings`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `staff`
--
ALTER TABLE `staff`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `testimonial`
--
ALTER TABLE `testimonial`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `volunteerapplication`
--
ALTER TABLE `volunteerapplication`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
