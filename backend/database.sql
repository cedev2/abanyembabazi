CREATE DATABASE IF NOT EXISTS abanyembabazi;
USE abanyembabazi;

-- SiteSettings
CREATE TABLE IF NOT EXISTS SiteSettings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    site_name VARCHAR(255) DEFAULT 'Abanyembabazi Foundation',
    hero_title VARCHAR(255) DEFAULT 'From Hope to Healing',
    hero_subtitle TEXT,
    hero_image VARCHAR(255),
    logo_url VARCHAR(255),
    dashboard_visits INT DEFAULT 0,
    contact_email VARCHAR(255),
    contact_phone VARCHAR(255),
    address TEXT,
    whatsapp_number VARCHAR(20) DEFAULT '250787069078',
    ussd_code VARCHAR(50) DEFAULT '*182*8*1*999969#',
    bank_account VARCHAR(100) DEFAULT '100219584557',
    bank_name VARCHAR(255) DEFAULT 'Bank of Kigali',
    account_name VARCHAR(255) DEFAULT 'Abanyembabazi',
    about_text TEXT,
    mission_text TEXT,
    vision_text TEXT,
    facebook_url VARCHAR(255),
    twitter_url VARCHAR(255),
    instagram_url VARCHAR(255),
    linkedin_url VARCHAR(255)
);

INSERT INTO SiteSettings (site_name, hero_title, hero_subtitle, hero_image, contact_email, whatsapp_number, about_text, mission_text, vision_text)
VALUES (
    'Abanyembabazi Foundation',
    'From Hope to Healing.',
    'Restoring dignity and hope to vulnerable children, mothers, and families in Rwanda through hospital care, child welfare, and community health programs.',
    'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80',
    'info@abanyembabazi.org',
    '250787069078',
    'Abanyembabazi is a non-profit organization dedicated to supporting the most vulnerable members of our society.',
    'Our mission is to provide essential care and support to street children and hospital patients.',
    'Our vision is a society where every child and mother has access to basic needs and quality care.'
);

-- Project
CREATE TABLE IF NOT EXISTS Project (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) DEFAULT 'Other',
    description TEXT,
    photo VARCHAR(255),
    impact_count INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'Active',
    link VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO Project (title, category, description, photo, impact_count) VALUES
('Nutrition Assistance for Street Children', 'Street Children', 'Provides weekly nutritious meals to over 200 street children in Kigali, along with registration and care tracking.', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', 200),
('Hospital Mother Support Program', 'Hospital Care', 'Supports over 1,511 mothers and newborns in partnered hospitals with baby supplies and emotional support.', 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80', 1511),
('Hospital Meals for Patients', 'Hospital Care', 'Delivers meals to approximately 3,000 vulnerable patients across 12 hospitals.', 'https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?w=800&q=80', 3000),
('Home Birth Post-Natal Care', 'Hospital Care', 'Outreach programs for mothers who gave birth at home without medical assistance.', 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', 85);

-- Staff
CREATE TABLE IF NOT EXISTS Staff (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(255),
    bio TEXT,
    quote TEXT,
    photo VARCHAR(255),
    display_order INT DEFAULT 0
);

INSERT INTO Staff (full_name, role, photo, display_order, bio, quote) VALUES
('Innocent Tuyishimire', 'Founder & President', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', 1, 'Innocent is dedicated to community service.', 'Healing begins with hope.'),
('UWIZEYIMANA Jeanne d''Arc', 'Vice President & Counsel', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop', 2, 'Jeanne d''Arc provides legal and strategic guidance.', 'Justice and care go hand in hand.'),
('Marie Grace NYIRAHABIMANA', 'County Audit President & Nurse', 'https://images.unsplash.com/photo-1559839734-2b71f1536783?w=400&h=400&fit=crop', 3, 'Marie Grace is a professional nurse.', 'Health is wealth.'),
('AYINKAMIYE Immaculee', 'County Treasurer', 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=400&h=400&fit=crop', 4, 'Immaculee manages our finances with transparency.', 'Every coin counts.');

-- Testimonial
CREATE TABLE IF NOT EXISTS Testimonial (
    id INT AUTO_INCREMENT PRIMARY KEY,
    author VARCHAR(255),
    content TEXT,
    role VARCHAR(255),
    photo VARCHAR(255),
    display_order INT DEFAULT 0,
    status VARCHAR(50) DEFAULT 'Published'
);

INSERT INTO Testimonial (author, content, role) VALUES
('Jean Damascene', 'Abanyembabazi saved my child when I had no food at the hospital. They are truly angels sent by God.', 'Beneficiary'),
('Claudine Umutoni', 'The postnatal care I received after my home birth was life-changing. They taught me how to care for my baby.', 'Teen Mother');

-- Event
CREATE TABLE IF NOT EXISTS Event (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE,
    time VARCHAR(50),
    location VARCHAR(255),
    photo VARCHAR(255),
    category VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Upcoming'
);

-- BlogPost
CREATE TABLE IF NOT EXISTS BlogPost (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255),
    excerpt TEXT,
    content TEXT,
    photo VARCHAR(255),
    author VARCHAR(255),
    category VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Published',
    published_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- VolunteerApplication
CREATE TABLE IF NOT EXISTS VolunteerApplication (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(255),
    skills TEXT,
    availability TEXT,
    hours_per_week VARCHAR(50),
    cv_url VARCHAR(255),
    message TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    admin_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PartnerApplication
CREATE TABLE IF NOT EXISTS PartnerApplication (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50),
    name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(255),
    details TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    admin_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Donation
CREATE TABLE IF NOT EXISTS Donation (
    id INT AUTO_INCREMENT PRIMARY KEY,
    donor_name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(255),
    amount DECIMAL(10, 2),
    currency VARCHAR(10) DEFAULT 'RWF',
    payment_method VARCHAR(255),
    message TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Admins
CREATE TABLE IF NOT EXISTS Admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Password is hashed on first login (or run backend/migrate.php)
INSERT INTO Admins (email, password) VALUES ('abanyembabazi@gmail.com', '123456789');
