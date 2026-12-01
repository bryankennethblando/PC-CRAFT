ALTER TABLE assembly_attempts
  ADD COLUMN workspace_key VARCHAR(24) NULL,
  ADD COLUMN workspace_state JSON NULL,
  ADD COLUMN workspace_revision INT UNSIGNED NOT NULL DEFAULT 0,
  ADD KEY ix_assembly_workspace (user_id, workspace_key, assembly_attempt_id);

ALTER TABLE troubleshooting_attempts
  MODIFY COLUMN scenario_id BIGINT UNSIGNED NULL,
  ADD COLUMN workspace_key VARCHAR(24) NULL,
  ADD COLUMN workspace_state JSON NULL,
  ADD COLUMN workspace_revision INT UNSIGNED NOT NULL DEFAULT 0,
  ADD KEY ix_trouble_workspace (user_id, workspace_key, attempt_id);

INSERT INTO schema_migrations (version) VALUES ('004_lab_workspaces');
