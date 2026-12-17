-- Lets a project's PO number be corrected without losing its BOM / timeline.
-- Changing projects.po_number now cascades to the two tables that have a foreign key to it.
alter table project_bom drop constraint if exists project_bom_po_number_fkey;
alter table project_bom add constraint project_bom_po_number_fkey
  foreign key (po_number) references projects (po_number) on update cascade;
alter table project_timeline drop constraint if exists project_timeline_po_number_fkey;
alter table project_timeline add constraint project_timeline_po_number_fkey
  foreign key (po_number) references projects (po_number) on update cascade;
