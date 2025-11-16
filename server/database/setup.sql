-- ============================================================
-- MEAN Stack E-Commerce Database Setup Script
-- MySQL 8.0+
-- Generated: November 2025
-- ============================================================

-- Set character set to UTF-8
SET NAMES utf8;
SET time_zone = '+00:00';
SET foreign_key_checks = 0;
SET sql_mode = 'NO_AUTO_VALUE_ON_ZERO';
SET NAMES utf8mb4;

-- ============================================================
-- Create Database
-- ============================================================
CREATE DATABASE IF NOT EXISTS `mean_cap` 
  DEFAULT CHARACTER SET utf8mb4 
  COLLATE utf8mb4_0900_ai_ci 
  DEFAULT ENCRYPTION='N';

USE `mean_cap`;

-- ============================================================
-- Users Table
-- ============================================================
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'User ID',
  `username` varchar(100) NOT NULL COMMENT 'Unique username',
  `password` varchar(255) NOT NULL COMMENT 'Bcrypt hashed password',
  `role` enum('admin','user') NOT NULL DEFAULT 'user' COMMENT 'User role',
  `profile_image` varchar(255) DEFAULT NULL COMMENT 'Profile image filename',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Account creation time',
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last profile update',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- Orders Table
-- ============================================================
DROP TABLE IF EXISTS `orders`;
CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Order ID',
  `user_id` int NOT NULL COMMENT 'Foreign key to users',
  `total_amount` decimal(12,2) NOT NULL DEFAULT '0.00' COMMENT 'Order total amount',
  `status` enum('pending','paid','shipped','completed','cancelled') NOT NULL DEFAULT 'pending' COMMENT 'Order status',
  `notes` varchar(255) DEFAULT NULL COMMENT 'Optional order notes',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Order creation time',
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last order update',
  PRIMARY KEY (`id`),
  KEY `ix_orders_user` (`user_id`),
  KEY `ix_orders_status` (`status`),
  CONSTRAINT `fk_orders_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- Addresses Table
-- ============================================================
DROP TABLE IF EXISTS `addresses`;
CREATE TABLE `addresses` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'Address ID',
  `user_id` int NOT NULL COMMENT 'Foreign key to users',
  `line1` varchar(255) NOT NULL COMMENT 'Primary address line',
  `line2` varchar(255) DEFAULT NULL COMMENT 'Secondary address line',
  `city` varchar(100) NOT NULL COMMENT 'City name',
  `state` varchar(100) NOT NULL COMMENT 'State or province',
  `pin` varchar(20) NOT NULL COMMENT 'Postal or ZIP code',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Address creation time',
  `updated_at` datetime DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last address update',
  PRIMARY KEY (`id`),
  KEY `ix_addresses_user` (`user_id`),
  CONSTRAINT `fk_addresses_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- ============================================================
-- Re-enable foreign key checks
-- ============================================================
SET foreign_key_checks = 1;

-- ============================================================
-- Database Created Successfully!
-- ============================================================
-- Tables created:
-- 1. users - Stores user authentication and profile data
-- 2. orders - Stores user orders with status tracking
-- 3. addresses - Stores user shipping addresses
-- 
-- Foreign Key Relationships:
-- - orders.user_id → users.id (CASCADE DELETE)
-- - addresses.user_id → users.id (CASCADE DELETE)
-- ============================================================
