CREATE DATABASE IF NOT EXISTS korven_demo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE korven_demo;

CREATE TABLE IF NOT EXISTS demo_requests (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  remote_id BIGINT UNSIGNED NULL,
  source_origin VARCHAR(120) NOT NULL DEFAULT 'local',
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  phone VARCHAR(40) NULL,
  company_name VARCHAR(160) NOT NULL,
  company_size VARCHAR(20) NULL,
  interest VARCHAR(40) NULL,
  notes TEXT NULL,
  kvkk_accepted TINYINT(1) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'NEW',
  ip_hash CHAR(64) NULL,
  user_agent VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_remote_id (remote_id),
  KEY idx_status_created (status, created_at),
  KEY idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
