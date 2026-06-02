CREATE DATABASE IF NOT EXISTS github_analyzer;

USE github_analyzer;

CREATE TABLE IF NOT EXISTS profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  bio TEXT,
  avatar_url VARCHAR(500),
  public_repos INT DEFAULT 0,
  followers INT DEFAULT 0,
  following INT DEFAULT 0,
  created_at_github DATETIME,
  total_stars INT DEFAULT 0,
  total_forks INT DEFAULT 0,
  most_used_language VARCHAR(100),
  company VARCHAR(255),
  location VARCHAR(255),
  blog VARCHAR(500),
  twitter_username VARCHAR(255),
  analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_analyzed_at (analyzed_at)
);
