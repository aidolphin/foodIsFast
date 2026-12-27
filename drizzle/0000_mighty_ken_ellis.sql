CREATE TABLE `foods` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`category` text NOT NULL,
	`price` integer NOT NULL,
	`note` text,
	`image` text,
	`description` text,
	`ingredients` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
