CREATE DATABASE IF NOT EXISTS taskManager;
USE taskManager;

CREATE TABLE IF NOT EXISTS tasks (
id INT AUTO_INCREMENT PRIMARY KEY,
title VARCHAR(255) NOT NULL,
description TEXT,
status ENUM('pending', 'in-progress', 'completed') DEFAULT 'pending',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO tasks (title, description, status) VALUES
('Complete project', 'Finish the task management application', 'pending'),
('Buy groceries', 'Milk, eggs, bread, and fruits', 'pending'),
('Learn React', 'Study React hooks and state management', 'in-progress');
