-- phpMyAdmin SQL Dump
-- version 5.0.4
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 31-10-2025 a las 10:44:04
-- Versión del servidor: 10.4.16-MariaDB
-- Versión de PHP: 7.4.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `construction_mgr`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `audit_logs`
--

CREATE TABLE `audit_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `actor_user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `action` varchar(100) COLLATE utf8mb4_spanish_ci NOT NULL,
  `entity` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `entity_id` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`details`)),
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `created_by_user_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_spanish_ci NOT NULL,
  `description` text COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `budget_min` decimal(12,2) DEFAULT NULL,
  `budget_max` decimal(12,2) DEFAULT NULL,
  `location` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `province` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `postal_code` varchar(20) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('draft','open','assigned','in_progress','completed','cancelled') COLLATE utf8mb4_spanish_ci NOT NULL DEFAULT 'draft',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `jobs`
--

INSERT INTO `jobs` (`id`, `created_by_user_id`, `title`, `description`, `budget_min`, `budget_max`, `location`, `city`, `province`, `postal_code`, `start_date`, `end_date`, `status`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'Pintura portal edificio', 'Pintado de portal y rellano del 4ºA', '200.00', '450.00', 'C/ Mayor 10', 'Alicante', NULL, NULL, '2025-11-10', NULL, 'open', '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `job_comments`
--

CREATE TABLE `job_comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `comment` text COLLATE utf8mb4_spanish_ci NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `job_comments`
--

INSERT INTO `job_comments` (`id`, `job_id`, `user_id`, `comment`, `created_at`) VALUES
(1, 1, 1, 'Trabajo agregado, pendiente propuestas adicionales.', '2025-10-31 10:43:19');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `job_professionals`
--

CREATE TABLE `job_professionals` (
  `job_id` bigint(20) UNSIGNED NOT NULL,
  `professional_id` bigint(20) UNSIGNED NOT NULL,
  `assigned_by_user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `assigned_at` datetime NOT NULL DEFAULT current_timestamp(),
  `role_description` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `agreed_rate` decimal(10,2) DEFAULT NULL,
  `status` enum('proposed','accepted','rejected','in_progress','finished') COLLATE utf8mb4_spanish_ci NOT NULL DEFAULT 'proposed'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `job_professionals`
--

INSERT INTO `job_professionals` (`job_id`, `professional_id`, `assigned_by_user_id`, `assigned_at`, `role_description`, `agreed_rate`, `status`) VALUES
(1, 1, 1, '2025-10-31 10:43:19', 'Pintor principal', '250.00', 'proposed');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `professionals`
--

CREATE TABLE `professionals` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `display_name` varchar(150) COLLATE utf8mb4_spanish_ci NOT NULL,
  `company` varchar(150) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `phone` varchar(30) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `email` varchar(150) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `address` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `province` varchar(100) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `postal_code` varchar(20) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `lat` decimal(10,7) DEFAULT NULL,
  `lng` decimal(10,7) DEFAULT NULL,
  `hourly_rate` decimal(10,2) DEFAULT NULL,
  `rating` decimal(3,2) DEFAULT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `professionals`
--

INSERT INTO `professionals` (`id`, `user_id`, `display_name`, `company`, `description`, `phone`, `email`, `address`, `city`, `province`, `postal_code`, `lat`, `lng`, `hourly_rate`, `rating`, `active`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, NULL, 'Carlos Pinturas SL', 'Carlos Pinturas SL', 'Especialistas en pintura decorativa y exteriores', '+34-612345678', 'carlos@pinturas.local', NULL, 'Alicante', NULL, NULL, NULL, NULL, '15.00', NULL, 1, '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL),
(2, NULL, 'Manuel Construcciones', 'Manuel Construcciones', 'Obras pequeñas y reformas', '+34-622222222', 'manuel@obras.local', NULL, 'Valencia', NULL, NULL, NULL, NULL, '18.50', NULL, 1, '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL),
(3, NULL, 'Ana Electricidad', NULL, 'Electricista con 8 años de experiencia', '+34-633333333', 'ana@electro.local', NULL, 'Alicante', NULL, NULL, NULL, NULL, '20.00', NULL, 1, '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `professional_documents`
--

CREATE TABLE `professional_documents` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `professional_id` bigint(20) UNSIGNED NOT NULL,
  `doc_type` varchar(80) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `file_path` varchar(500) COLLATE utf8mb4_spanish_ci NOT NULL,
  `file_name` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `uploaded_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `professional_professions`
--

CREATE TABLE `professional_professions` (
  `professional_id` bigint(20) UNSIGNED NOT NULL,
  `profession_id` smallint(5) UNSIGNED NOT NULL,
  `experience_years` tinyint(3) UNSIGNED DEFAULT 0,
  `certificates` text COLLATE utf8mb4_spanish_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `professional_professions`
--

INSERT INTO `professional_professions` (`professional_id`, `profession_id`, `experience_years`, `certificates`) VALUES
(1, 1, 10, NULL),
(2, 2, 12, NULL),
(3, 3, 8, NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `professional_reviews`
--

CREATE TABLE `professional_reviews` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `professional_id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED DEFAULT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `rating` tinyint(3) UNSIGNED NOT NULL CHECK (`rating` between 1 and 5),
  `comment` text COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `professional_reviews`
--

INSERT INTO `professional_reviews` (`id`, `professional_id`, `job_id`, `user_id`, `rating`, `comment`, `created_at`) VALUES
(1, 1, 1, 1, 5, 'Buen trabajo en el portal, muy profesional.', '2025-10-31 10:43:19');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `professions`
--

CREATE TABLE `professions` (
  `id` smallint(5) UNSIGNED NOT NULL,
  `code` varchar(50) COLLATE utf8mb4_spanish_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_spanish_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `professions`
--

INSERT INTO `professions` (`id`, `code`, `name`, `description`, `active`) VALUES
(1, 'painter', 'Pintor', 'Trabajos de pintura interior/exterior', 1),
(2, 'bricklayer', 'Albañil', 'Albañilería general y reparaciones', 1),
(3, 'electrician', 'Electricista', 'Instalaciones eléctricas y reparaciones', 1),
(4, 'plumber', 'Fontanero', 'Instalaciones de agua y gas', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id` tinyint(3) UNSIGNED NOT NULL,
  `code` varchar(30) COLLATE utf8mb4_spanish_ci NOT NULL,
  `name` varchar(60) COLLATE utf8mb4_spanish_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_spanish_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `code`, `name`, `description`) VALUES
(1, 'admin', 'Administrador', 'Usuario con permisos totales'),
(2, 'user', 'Usuario', 'Usuario normal, sin permisos de admin');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `role_id` tinyint(3) UNSIGNED NOT NULL DEFAULT 2,
  `username` varchar(100) COLLATE utf8mb4_spanish_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_spanish_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_spanish_ci NOT NULL,
  `full_name` varchar(150) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `phone` varchar(30) COLLATE utf8mb4_spanish_ci DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_spanish_ci;

--
-- Volcado de datos para la tabla `users`
--

INSERT INTO `users` (`id`, `role_id`, `username`, `email`, `password_hash`, `full_name`, `phone`, `is_active`, `created_at`, `updated_at`, `deleted_at`) VALUES
(1, 1, 'admin', 'admin@example.local', '$2b$12$EXAMPLEHASHFORADMIN', 'Administrador Principal', '+34-600000000', 1, '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL),
(2, 2, 'operador', 'operador@example.local', '$2b$12$EXAMPLEHASHUSER', 'Operador Plataforma', '+34-611111111', 1, '2025-10-31 10:43:19', '2025-10-31 10:43:19', NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_audit_user` (`actor_user_id`);

--
-- Indices de la tabla `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_jobs_title` (`title`),
  ADD KEY `idx_jobs_status` (`status`),
  ADD KEY `fk_jobs_creator` (`created_by_user_id`);

--
-- Indices de la tabla `job_comments`
--
ALTER TABLE `job_comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_jc_job` (`job_id`),
  ADD KEY `fk_jc_user` (`user_id`);

--
-- Indices de la tabla `job_professionals`
--
ALTER TABLE `job_professionals`
  ADD PRIMARY KEY (`job_id`,`professional_id`),
  ADD KEY `fk_jp_professional` (`professional_id`),
  ADD KEY `fk_jp_assigned_by` (`assigned_by_user_id`);

--
-- Indices de la tabla `professionals`
--
ALTER TABLE `professionals`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_professionals_email` (`email`),
  ADD KEY `idx_professionals_name` (`display_name`),
  ADD KEY `idx_professionals_city` (`city`);

--
-- Indices de la tabla `professional_documents`
--
ALTER TABLE `professional_documents`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pd_professional` (`professional_id`);

--
-- Indices de la tabla `professional_professions`
--
ALTER TABLE `professional_professions`
  ADD PRIMARY KEY (`professional_id`,`profession_id`),
  ADD KEY `fk_pp_profession` (`profession_id`);

--
-- Indices de la tabla `professional_reviews`
--
ALTER TABLE `professional_reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_pr_professional` (`professional_id`),
  ADD KEY `fk_pr_job` (`job_id`),
  ADD KEY `fk_pr_user` (`user_id`);

--
-- Indices de la tabla `professions`
--
ALTER TABLE `professions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_professions_code` (`code`),
  ADD UNIQUE KEY `uq_professions_name` (`name`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_roles_code` (`code`);

--
-- Indices de la tabla `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_users_email` (`email`),
  ADD UNIQUE KEY `uq_users_username` (`username`),
  ADD KEY `idx_users_fullname` (`full_name`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `audit_logs`
--
ALTER TABLE `audit_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `job_comments`
--
ALTER TABLE `job_comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `professionals`
--
ALTER TABLE `professionals`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `professional_documents`
--
ALTER TABLE `professional_documents`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `professional_reviews`
--
ALTER TABLE `professional_reviews`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `professions`
--
ALTER TABLE `professions`
  MODIFY `id` smallint(5) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id` tinyint(3) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `audit_logs`
--
ALTER TABLE `audit_logs`
  ADD CONSTRAINT `fk_audit_user` FOREIGN KEY (`actor_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Filtros para la tabla `jobs`
--
ALTER TABLE `jobs`
  ADD CONSTRAINT `fk_jobs_creator` FOREIGN KEY (`created_by_user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `job_comments`
--
ALTER TABLE `job_comments`
  ADD CONSTRAINT `fk_jc_job` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_jc_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `job_professionals`
--
ALTER TABLE `job_professionals`
  ADD CONSTRAINT `fk_jp_assigned_by` FOREIGN KEY (`assigned_by_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_jp_job` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_jp_professional` FOREIGN KEY (`professional_id`) REFERENCES `professionals` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `professional_documents`
--
ALTER TABLE `professional_documents`
  ADD CONSTRAINT `fk_pd_professional` FOREIGN KEY (`professional_id`) REFERENCES `professionals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `professional_professions`
--
ALTER TABLE `professional_professions`
  ADD CONSTRAINT `fk_pp_profession` FOREIGN KEY (`profession_id`) REFERENCES `professions` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pp_professional` FOREIGN KEY (`professional_id`) REFERENCES `professionals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Filtros para la tabla `professional_reviews`
--
ALTER TABLE `professional_reviews`
  ADD CONSTRAINT `fk_pr_job` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pr_professional` FOREIGN KEY (`professional_id`) REFERENCES `professionals` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_pr_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
