CREATE DATABASE IF NOT EXISTS pakestate_db;
USE pakestate_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    phone VARCHAR(25) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('buyer', 'dealer', 'admin') DEFAULT 'buyer',
    agency_name VARCHAR(150) NULL,
    city VARCHAR(80) NULL,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    dealer_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    purpose ENUM('Buy', 'Rent', 'Commercial') NOT NULL,
    property_type ENUM('Houses', 'Plots', 'Flats', 'Commercial', 'New projects') NOT NULL,
    city VARCHAR(80) NOT NULL,
    location VARCHAR(150) NOT NULL,
    price DECIMAL(15, 2) NOT NULL,
    price_label VARCHAR(60) NOT NULL, -- e.g., "PKR 4.5 Crore" or "PKR 85,000 / month"
    area_size VARCHAR(50) NOT NULL,   -- e.g., "1 Kanal", "10 Marla", "1,850 sq ft"
    bedrooms INT DEFAULT 0,
    bathrooms INT DEFAULT 0,
    description TEXT,
    image_url VARCHAR(255),
    status ENUM('Active', 'Pending review', 'Expired', 'Rejected') DEFAULT 'Pending review',
    views INT DEFAULT 0,
    expires_at DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (dealer_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE inquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    property_id INT NOT NULL,
    buyer_id INT NOT NULL,
    dealer_id INT NOT NULL,
    message TEXT NOT NULL,
    dealer_reply TEXT NULL,
    status ENUM('New', 'Replied') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (buyer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (dealer_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE saved_properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    property_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_save (user_id, property_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
);