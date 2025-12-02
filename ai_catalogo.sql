-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-11-2025 a las 18:16:52
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `ai_catalogo`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empresas`
--

CREATE TABLE `empresas` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `sector` varchar(100) NOT NULL,
  `tipo_ia` varchar(100) NOT NULL,
  `descripcion` text NOT NULL,
  `tecnologias` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`tecnologias`)),
  `website` varchar(255) DEFAULT NULL,
  `email_contacto` varchar(100) DEFAULT NULL,
  `fun_fact` text DEFAULT NULL,
  `views` int(11) DEFAULT 0,
  `last_update` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `empresas`
--

INSERT INTO `empresas` (`id`, `usuario_id`, `nombre`, `sector`, `tipo_ia`, `descripcion`, `tecnologias`, `website`, `email_contacto`, `fun_fact`, `views`, `last_update`) VALUES
(1, 8, 'OpenAI', 'Tecnología', 'IA Generativa, NLP', 'Líder en investigación de inteligencia artificial...', '[\"Deep Learning\", \"Transformers\", \"GPT\", \"DALL-E\"]', 'https://openai.com', 'info@openai.com', 'GPT-3 tiene 175 mil millones de parámetros...', 0, '2025-11-11 06:54:47'),
(2, 9, 'DeepMind', 'Investigación', 'Machine Learning, Robótica', 'Compañía de investigación en IA adquirida por Google...', '[\"Reinforcement Learning\", \"Neural Networks\", \"AlphaGo\"]', 'https://deepmind.com', 'contact@deepmind.com', 'AlphaFold resolvió uno de los mayores desafíos de la biología...', 0, '2025-11-11 06:54:47'),
(3, 10, 'Tesla AI', 'Automotriz', 'Visión por Computadora, Robótica', 'División de IA de Tesla enfocada en conducción autónoma...', '[\"Computer Vision\", \"Neural Networks\", \"Autopilot\", \"Dojo\"]', 'https://tesla.com/ai', 'ai@tesla.com', 'Tesla está construyendo Dojo, una supercomputadora...', 0, '2025-11-11 06:54:47'),
(4, 11, 'Anthropic', 'Tecnología', 'NLP, IA Generativa', 'Empresa de investigación en IA enfocada en crear sistemas seguros...', '[\"Constitutional AI\", \"NLP\", \"Large Language Models\"]', 'https://anthropic.com', 'hello@anthropic.com', 'Anthropic fue fundada por ex-miembros de OpenAI...', 0, '2025-11-11 06:54:47'),
(5, 12, 'Boston Dynamics', 'Robótica', 'Robótica, Visión por Computadora', 'Pioneros en robótica avanzada, creadores de robots como Spot...', '[\"Robotics\", \"Computer Vision\", \"Motion Planning\"]', 'https://bostondynamics.com', 'info@bostondynamics.com', 'Su robot Atlas puede hacer parkour y saltos mortales...', 0, '2025-11-11 06:54:47'),
(6, 13, 'Stability AI', 'Arte y Diseño', 'IA Generativa, Visión', 'Creadores de Stable Diffusion, democratizando el acceso...', '[\"Diffusion Models\", \"Stable Diffusion\", \"Generative AI\"]', 'https://stability.ai', 'contact@stability.ai', 'Stable Diffusion es de código abierto...', 0, '2025-11-11 06:54:47'),
(7, 14, 'juanIA', 'Educacion', 'Procesamiento de Lenguaje Natural', 'Innovamos en IA Generativa y NLP. Nuestra plataforma ayuda a las empresas a analizar millones de documentos y automatizar la comunicación, transformando datos en decisiones.', '[\"python\",\"html\"]', 'https://classroom.google.com', 'juan@gmail.com', 'ASDFGHJH', 0, '2025-11-11 17:10:03');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sectores`
--

CREATE TABLE `sectores` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `sectores`
--

INSERT INTO `sectores` (`id`, `nombre`) VALUES
(9, 'Automotriz'),
(3, 'Educacion'),
(6, 'Entretenimiento'),
(8, 'Investigación'),
(5, 'Manufactura'),
(1, 'Salud'),
(7, 'Tecnología');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos_ia`
--

CREATE TABLE `tipos_ia` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `tipos_ia`
--

INSERT INTO `tipos_ia` (`id`, `nombre`) VALUES
(5, 'IA Generativa'),
(4, 'Machine Learning'),
(2, 'Procesamiento de Lenguaje Natural'),
(3, 'Robótica'),
(1, 'Visión por Computadora');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('usuario','empresa','admin') NOT NULL,
  `fecha_registro` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `rol`, `fecha_registro`) VALUES
(1, 'ADMIN', 'admin@tuproyecto.com', '$2y$10$8zUxfe5DaW9Cs8o.sKFBou6Czkwqb5kc36l/1sX1vW7wTuV9aPMbK', 'admin', '2025-11-11 05:24:07'),
(2, 'Leonardo Chavez Romero', 'leocharo.17@gmail.com', '$2y$10$tUGf3BbCCpPe/hWx0w3uMOLaAKCM9zPuLCPYQynkj.xSWinboBapa', 'usuario', '2025-11-11 06:21:01'),
(8, 'OpenAI', 'info@openai.com', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(9, 'DeepMind', 'contact@deepmind.com', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(10, 'Tesla AI', 'ai@tesla.com', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(11, 'Anthropic', 'hello@anthropic.com', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(12, 'Boston Dynamics', 'info@bostondynamics.com', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(13, 'Stability AI', 'contact@stability.ai', '$2y$10$ZtRPJ5rN20l67T.v4g81s.R6z.h/v.vC.O/5.p3A.i.a.C.W/O', 'empresa', '2025-11-11 06:54:47'),
(14, 'Juan Gabriel Lopez Lopez', 'juan@gmail.com', '$2y$10$yTzBdi6g873cT1LRungA/OViBI7ynaUwqWJJY.pWXs3teBjcgoUym', 'empresa', '2025-11-11 07:11:25');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `empresas`
--
ALTER TABLE `empresas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`);

--
-- Indices de la tabla `sectores`
--
ALTER TABLE `sectores`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `tipos_ia`
--
ALTER TABLE `tipos_ia`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `empresas`
--
ALTER TABLE `empresas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `sectores`
--
ALTER TABLE `sectores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT de la tabla `tipos_ia`
--
ALTER TABLE `tipos_ia`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `empresas`
--
ALTER TABLE `empresas`
  ADD CONSTRAINT `empresas_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
