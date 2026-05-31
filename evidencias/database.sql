CREATE DATABASE IF NOT EXISTS proviemplea_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE proviemplea_db;

CREATE TABLE IF NOT EXISTS perfiles_cv_ciego (
  id INT NOT NULL AUTO_INCREMENT,
  codigo_perfil VARCHAR(20) NOT NULL UNIQUE,
  titular_profesional VARCHAR(255) NOT NULL,
  resumen_competencias TEXT NOT NULL,
  anios_experiencia SMALLINT NOT NULL CHECK (anios_experiencia >= 0),
  nivel_educacion ENUM('Técnico Nivel Superior','Profesional','Posgrado','Otro') NOT NULL,
  disponibilidad ENUM('Inmediata','30 días','60 días','Solo part-time') NOT NULL,
  modalidad_preferida ENUM('Presencial','Remoto','Híbrido','Indiferente') NOT NULL,
  pretension_renta_min INT NULL,
  pretension_renta_max INT NULL,
  sector_industria_interes VARCHAR(100) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS competencias_tecnicas (
  id INT NOT NULL AUTO_INCREMENT,
  perfil_id INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  nivel ENUM('Básico','Intermedio','Avanzado','Experto') NOT NULL,
  categoria ENUM('Lenguaje','Framework','Herramienta','Metodología','Soft Skill') NOT NULL,
  anios_uso SMALLINT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (perfil_id) REFERENCES perfiles_cv_ciego(id) ON DELETE RESTRICT
);

-- Inserta un perfil de prueba
INSERT INTO perfiles_cv_ciego (codigo_perfil, titular_profesional, resumen_competencias, anios_experiencia, nivel_educacion, disponibilidad, modalidad_preferida, sector_industria_interes) 
VALUES ('PRO-2026-0001', 'Desarrollador Analista', 'Especialista en sistemas robustos y metodologías de inventario.', 2, 'Técnico Nivel Superior', 'Inmediata', 'Remoto', 'Tecnología');