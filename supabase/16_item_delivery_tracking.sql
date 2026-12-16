-- 16_item_delivery_tracking.sql
-- Per-item progress for each quotation linked to a PO (the quotation tabs inside a project):
-- fabrication stage plus partial deliveries (delivered qty / date / DR#). Safe to re-run.
alter table project_item_quantities add column if not exists stage text not null default 'PO Received';
alter table project_item_quantities add column if not exists delivered_qty numeric not null default 0;
alter table project_item_quantities add column if not exists delivered_date date;
alter table project_item_quantities add column if not exists dr_number text;
