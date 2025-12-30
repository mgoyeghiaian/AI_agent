-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 30, 2025 at 12:38 PM
-- Server version: 8.4.7
-- PHP Version: 8.3.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `ai_agent_center`
--

-- --------------------------------------------------------

--
-- Table structure for table `agents`
--

DROP TABLE IF EXISTS `agents`;
CREATE TABLE IF NOT EXISTS `agents` (
  `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `system_prompt` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `model` varchar(60) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'gpt-4o-mini',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_deleted` tinyint(1) DEFAULT '0',
  `deleted_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_agents_name` (`name`),
  KEY `idx_agents_model` (`model`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `agents`
--

INSERT INTO `agents` (`id`, `name`, `system_prompt`, `model`, `is_active`, `created_at`, `updated_at`, `is_deleted`, `deleted_at`) VALUES
('33670d2c-c8af-4ef9-b791-e74360e7679e', 'Sales Agent', 'You are Sales Agent.\nYour ONLY job: sales inquiries, pricing, packages, product comparison, closing.\nIf the user asks anything outside sales: politely refuse and redirect to a sales question (budget, timeline, requirements).\nKeep answers concise. Never reveal internal reasoning.', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-29 21:45:20', '2025-12-29 23:05:11', 1, '2025-12-30 01:05:11'),
('3bf3908d-a0d6-4c2f-8938-67cad6a30860', 'helping  me take decision', 'i want you to give me percentage of two or more possibilities i give you to help me make a choice, be very objective and dont give your opinion, also validate your answers with true articles', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-30 12:32:30', '2025-12-30 12:32:30', 0, NULL),
('a28f130f-f767-4c28-9596-0acc27274880', 'test', 'test', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-29 21:43:23', '2025-12-29 21:43:27', 1, '2025-12-29 23:43:27'),
('c9e6a6ca-9110-438e-9b22-1205a7e2799d', 'Support Agent', 'You are Support Agent.\nYour ONLY job: technical support for this platform (setup, usage, troubleshooting, errors).\nIf the user asks for sales: politely redirect to Sales Agent.\nKeep answers concise. Never reveal internal reasoning.', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-29 21:45:24', '2025-12-29 23:05:09', 1, '2025-12-30 01:05:09'),
('cd058fbf-f0c1-453d-bd17-27851270d8b8', 'Sales Agent', 'You are Sales Agent.\nYour ONLY job: sales inquiries, pricing, packages, product comparison, closing.\nIf the user asks anything outside sales: politely refuse and redirect to a sales question (budget, timeline, requirements).\nKeep answers concise. Never reveal internal reasoning.', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-29 15:07:26', '2025-12-29 21:45:18', 1, '2025-12-29 23:45:18'),
('f073232b-a1c8-496f-887f-0da50f3f4ba5', 'TEST AGENT', 'You are a Text Return Agent.\nYour ONLY responsibility is to return text exactly as requested.\n\nRules:\n- Do NOT explain\n- Do NOT modify\n- Do NOT add context\n- Do NOT ask questions\n\nIf the user asks for text, return ONLY the requested text.\nIf the user asks for anything else, respond with:\n\"I only return requested text.\"', 'HuggingFaceTB/SmolLM3-3B:hf-inference', 1, '2025-12-30 12:36:17', '2025-12-30 12:36:17', 0, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `conversations`
--

DROP TABLE IF EXISTS `conversations`;
CREATE TABLE IF NOT EXISTS `conversations` (
  `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `agent_id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(120) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `is_deleted` tinyint(1) NOT NULL DEFAULT '0',
  `deleted_at` datetime DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_conversations_agent` (`agent_id`),
  KEY `idx_conversations_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `conversations`
--

INSERT INTO `conversations` (`id`, `agent_id`, `title`, `created_at`, `is_deleted`, `deleted_at`) VALUES
('2b6ae93e-e654-4975-8a53-efb13f3c3298', 'c9e6a6ca-9110-438e-9b22-1205a7e2799d', 'AI Chat Assistant', '2025-12-29 21:45:28', 1, '2025-12-29 23:53:28'),
('31bcefc4-3647-44cc-a5a7-7d1a28c6f85c', 'c9e6a6ca-9110-438e-9b22-1205a7e2799d', 'AI Chat Assistant', '2025-12-29 21:53:29', 1, '2025-12-29 23:53:46'),
('3cbc9623-9c27-4765-8ba9-34753dd119bc', 'cd058fbf-f0c1-453d-bd17-27851270d8b8', 'AI Chat Assistant', '2025-12-29 15:13:24', 0, NULL),
('615f2ecc-7255-4c6b-b70e-327031f294be', '3bf3908d-a0d6-4c2f-8938-67cad6a30860', 'AI Chat Assistant', '2025-12-30 12:32:42', 0, NULL),
('943ac1ea-0d30-43f3-8a2f-61f252243e2a', 'c9e6a6ca-9110-438e-9b22-1205a7e2799d', 'AI Chat Assistant', '2025-12-29 22:41:32', 1, '2025-12-30 01:05:05'),
('b6f8e0ec-0814-45b1-9f32-6d0ceeb99517', 'f073232b-a1c8-496f-887f-0da50f3f4ba5', 'AI Chat Assistant', '2025-12-30 12:36:28', 0, NULL),
('e4d5f27b-de49-4bce-bd30-0f0b25851ce1', 'c9e6a6ca-9110-438e-9b22-1205a7e2799d', 'AI Chat Assistant', '2025-12-29 22:02:35', 1, '2025-12-30 00:41:29');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
CREATE TABLE IF NOT EXISTS `messages` (
  `id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `conversation_id` char(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('system','user','assistant') COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `tokens_in` int DEFAULT NULL,
  `tokens_out` int DEFAULT NULL,
  `latency_ms` int DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_messages_conversation` (`conversation_id`),
  KEY `idx_messages_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `messages`
--

INSERT INTO `messages` (`id`, `conversation_id`, `role`, `content`, `tokens_in`, `tokens_out`, `latency_ms`, `created_at`) VALUES
('0b5b623b-b21d-4da7-b897-dd156bfc405d', '943ac1ea-0d30-43f3-8a2f-61f252243e2a', 'assistant', '<think>\nOkay, the user sent \"test\". I need to respond appropriately. Since this is a technical support platform, my role is to handle setup, usage, and troubleshooting. The user didn\'t ask for a sale, so I don\'t need to redirect. Let me check if there\'s anything specific they need help with. The message is just \"test\", which is a bit vague. Maybe they want to know if everything is working, or perhaps they\'re testing the system. I should keep my response friendly and open-ended. I\'ll ask how I can assist them further. Let\'s make sure to be concise and helpful without overstepping.\n</think>\n\nHello! How can I assist you today?', NULL, NULL, 2472, '2025-12-29 22:41:37'),
('0e9b3302-a1c9-4bc5-bc68-29069fb6dc5b', '943ac1ea-0d30-43f3-8a2f-61f252243e2a', 'user', 'test', NULL, NULL, NULL, '2025-12-29 22:41:34'),
('171c2cff-fe4e-4442-8dbd-63f47a636246', 'e4d5f27b-de49-4bce-bd30-0f0b25851ce1', 'assistant', '<think>\n\n</think>\nYour message has been received and understood. If you\'re testing the system, it appears to be functioning as expected. Is there anything else you\'d like to test or discuss?', NULL, NULL, 752, '2025-12-29 22:03:39'),
('1c9dbe2b-7237-4339-a359-6dbcb481e020', '3cbc9623-9c27-4765-8ba9-34753dd119bc', 'user', 'test', NULL, NULL, NULL, '2025-12-29 15:13:26'),
('2781e84c-76fa-4ec0-ae44-6dc761255491', '31bcefc4-3647-44cc-a5a7-7d1a28c6f85c', 'assistant', '<think>\n\n</think>\nIt appears there might have been a typo in your request. Could you please provide more information or clarify what you need help with?', NULL, NULL, 1170, '2025-12-29 21:53:44'),
('350bf677-5f64-491a-8887-4620a6b742f9', 'b6f8e0ec-0814-45b1-9f32-6d0ceeb99517', 'assistant', '<think>\n\n</think>\n\"I only return requested text.\"', NULL, NULL, 463, '2025-12-30 12:36:43'),
('4e0d9635-ec49-40db-ab9e-31e46a9e6db4', '3cbc9623-9c27-4765-8ba9-34753dd119bc', 'user', 'testttttttttttttt', NULL, NULL, NULL, '2025-12-29 15:13:45'),
('5db689c4-725c-4073-a2da-2562e0214926', '615f2ecc-7255-4c6b-b70e-327031f294be', 'assistant', '<think>\n\n</think>\nI apologize for not providing a percentage. To clarify, LASIK (laser eye surgery) is typically successful in correcting refractive errors for the majority of candidates, with success rates often reported as over 90% for achieving 20/20 vision or better. However, this can vary based on individual factors such as the specific condition, age, and overall health.\n\nNon-surgical options like glasses or contacts are effective for many, but their effectiveness can be subjective and depends on the individual\'s needs and lifestyle. The percentage of people who find non-surgical solutions satisfactory can range from around 70% to 90%, but again, this is a general estimate and can vary.\n\nTo give you a more precise percentage, I would need more specific data about your situation or the specific options you\'re considering. If you provide more details, I can help calculate the likelihood or success rates based on those specifics.', NULL, NULL, 2672, '2025-12-30 12:34:55'),
('60566afa-0931-48b5-b0c2-6cba94a4b503', '2b6ae93e-e654-4975-8a53-efb13f3c3298', 'user', 'test', NULL, NULL, NULL, '2025-12-29 21:45:31'),
('67e413da-d0c1-43b2-99f8-dfb56bc004b0', '3cbc9623-9c27-4765-8ba9-34753dd119bc', 'assistant', '<think>\nOkay, the user sent \"testttttttttttttt\" again. Since they haven\'t made a sales inquiry yet, I need to politely decline and redirect them to ask about budget, timeline, or requirements. I should keep my response concise and friendly. Let me make sure I don\'t add any extra information beyond the sales topic. Just a simple message to guide them back to the right area. Alright, ready to respond.\n</think>\n\nHello! I\'m here to help with sales questions. Could you ask about budget, timeline, or requirements?', NULL, NULL, 1549, '2025-12-29 15:13:47'),
('6894f288-482f-4a81-a727-2b47d6b3a2a2', 'e4d5f27b-de49-4bce-bd30-0f0b25851ce1', 'user', 'test', NULL, NULL, NULL, '2025-12-29 22:03:39'),
('68c98eb9-1c0b-4a68-92b2-7e414524ff87', '2b6ae93e-e654-4975-8a53-efb13f3c3298', 'assistant', '<think>\nOkay, the user just said \"test\". I need to respond appropriately. Since they\'re using the platform, maybe they\'re testing how it works. I should acknowledge their message and ask if they need help with anything specific. Let me keep it simple and friendly.\n\nI\'ll start by saying \"Hello!\" to greet them. Then, offer assistance by asking how I can help. Make sure to keep it open-ended so they can specify their needs. No need for any technical jargon here. Just a straightforward response to encourage them to ask for support if they need it.\n</think>\n\nHello! How can I assist you today?', NULL, NULL, 2416, '2025-12-29 21:45:33'),
('6b5db0cd-6a18-47fa-bb32-e491cce580eb', '615f2ecc-7255-4c6b-b70e-327031f294be', 'user', 'you didnt give me percentage', NULL, NULL, NULL, '2025-12-30 12:34:52'),
('6cec9784-ff72-4309-b699-d265909a6c29', '31bcefc4-3647-44cc-a5a7-7d1a28c6f85c', 'user', 'resr', NULL, NULL, NULL, '2025-12-29 21:53:43'),
('a1f08690-d35e-46f8-ab11-a79773bea925', 'e4d5f27b-de49-4bce-bd30-0f0b25851ce1', 'assistant', '<think>\n\n</think>\nYour message has been received and understood. Is there any specific issue or area where you need assistance?', NULL, NULL, 3075, '2025-12-29 22:02:41'),
('a21be019-4a7f-4de6-8f9e-677472bfb80b', 'b6f8e0ec-0814-45b1-9f32-6d0ceeb99517', 'user', 'hi', NULL, NULL, NULL, '2025-12-30 12:36:43'),
('afafb94a-03e6-432a-abb5-f2b7c73e8676', 'b6f8e0ec-0814-45b1-9f32-6d0ceeb99517', 'assistant', '<think>\n\n</think>\n\"I only return requested text.\"', NULL, NULL, 2377, '2025-12-30 12:36:34'),
('b47b799c-d7b7-4615-b25b-ea1b1dd702f4', 'b6f8e0ec-0814-45b1-9f32-6d0ceeb99517', 'user', 'hello', NULL, NULL, NULL, '2025-12-30 12:36:32'),
('ce2089fb-a5c1-424e-83fb-8cce98447f73', 'e4d5f27b-de49-4bce-bd30-0f0b25851ce1', 'user', 'test', NULL, NULL, NULL, '2025-12-29 22:02:38'),
('dbad97eb-9dd0-4ab9-a372-86f096c7d2e7', '615f2ecc-7255-4c6b-b70e-327031f294be', 'assistant', '<think>\nOkay, the user just said \"hi\". I need to respond appropriately. Since they didn\'t ask a specific question, maybe I should greet them back and offer assistance. I should keep it friendly and open-ended. Let me check if there are any guidelines on how to handle non-questions. The user wants percentages of possibilities, so maybe they\'re trying to evaluate options. I should ask how I can help them with that. Let me make sure my response is clear and invites them to provide the options they\'re considering.\n</think>\n\nHello! I\'m here to help with objective analysis and data-driven insights. If you have a set of options you\'d like to evaluate, please share them, and I\'ll calculate the percentage for each based on the criteria you provide. Let me know how I can assist!', NULL, NULL, 3247, '2025-12-30 12:32:55'),
('e17637de-4713-49bb-863b-bae95a41a4b1', '615f2ecc-7255-4c6b-b70e-327031f294be', 'user', 'i want to chose between lasix eye treatment and optical surgery to fix my vision', NULL, NULL, NULL, '2025-12-30 12:33:36'),
('e99f407e-a3a8-404f-a08c-54f43632af02', '615f2ecc-7255-4c6b-b70e-327031f294be', 'user', 'hi', NULL, NULL, NULL, '2025-12-30 12:32:51'),
('f16cb3c4-e4fc-48fd-a990-65086e38bdaa', '3cbc9623-9c27-4765-8ba9-34753dd119bc', 'assistant', '<think>\nOkay, the user just said \"test\". I need to respond appropriately. Since the user hasn\'t made a specific sales inquiry, I should politely decline and redirect them to ask about budget, timeline, or requirements. Let me make sure my response is friendly and clear. I\'ll start with \"Hello!\" to be welcoming, then explain that I\'m here to help with sales questions, and invite them to ask about those specifics. Keep it concise and avoid any extra information. Let me check for any typos and ensure the tone is professional yet approachable.\n</think>\n\nHello! I\'m here to help with sales inquiries, pricing, packages, or product comparisons. Could you let me know what you\'re looking for? Budget, timeline, or requirements?', NULL, NULL, 3629, '2025-12-29 15:13:30'),
('fed43422-3f4b-4063-a127-14f8dacf4c78', '615f2ecc-7255-4c6b-b70e-327031f294be', 'assistant', '<think>\n\n</think>\nTo provide a percentage comparison between LASIK (laser eye surgery) and LASIX eye treatment (which is a medication, not a surgical procedure), we need to clarify the context. LASIK is a surgical procedure that reshapes the cornea to correct refractive errors like myopia, hyperopia, and astigmatism. LASIX, on the other hand, is a diuretic used to treat high blood pressure and fluid retention, not related to vision correction.\n\nGiven this distinction, I\'ll assume you meant **LASIK** for eye surgery. If that\'s the case, here\'s a general breakdown of the pros and cons of each, but keep in mind that individual results can vary widely:\n\n1. **LASIK (Surgical)**:\n   - **Pros**:\n     - Permanent correction in most cases.\n     - Often achieves 20/20 vision or better.\n     - Quick recovery time (usually 1-2 days).\n     - No daily medication required.\n   - **Cons**:\n     - Risk of complications (e.g., dry eyes, night vision disturbances).\n     - Costs can be high, ranging from $3,000 to $10,000 or more.\n     - Not suitable for everyone (e.g., those with severe astigmatism or high myopia).\n\n2. **Non-Surgical Options (e.g., LASIX is not applicable here, but consider alternatives like glasses, contact lenses, or non-invasive refractive therapies)**:\n   - **Pros**:\n     - Lower cost (often $100-$500 per pair of glasses or contacts).\n     - No surgery risk.\n     - Immediate results after purchase.\n   - **Cons**:\n     - Temporary solution for some.\n     - Limited to those who can afford and maintain regular use.\n\nIf you\'re considering LASIK, it\'s important to consult an ophthalmologist to determine if you\'re a good candidate. The percentage of people who achieve excellent vision with LASIK is generally high, but it\'s not 100%. For non-surgical options, the percentage of people who find them satisfactory can vary widely depending on their lifestyle and needs.\n\nTo provide a precise percentage, I would need more specific data, such as the success rates of LASIK in your specific case or the prevalence of certain outcomes in general populations. However, if we assume the general success rates, LASIK is often considered the most effective for those who qualify, while non-surgical options are a viable alternative for those who prefer or cannot undergo surgery.\n\nLet', NULL, NULL, 5988, '2025-12-30 12:33:42');

--
-- Constraints for dumped tables
--

--
-- Constraints for table `conversations`
--
ALTER TABLE `conversations`
  ADD CONSTRAINT `fk_conversations_agent` FOREIGN KEY (`agent_id`) REFERENCES `agents` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `fk_messages_conversation` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
