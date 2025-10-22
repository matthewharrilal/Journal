-- Full-text search virtual table using FTS5
CREATE VIRTUAL TABLE IF NOT EXISTS entries_fts USING fts5(
    title,
    content,
    tags,
    content=entries,
    content_rowid=id,
    tokenize='unicode61 remove_diacritics 1'
);

-- Populate FTS table with existing data
INSERT INTO entries_fts(rowid, title, content, tags)
SELECT 
    e.id,
    e.title,
    e.content,
    COALESCE(
        (SELECT GROUP_CONCAT(t.name, ' ') 
         FROM tags t
         INNER JOIN entry_tags et ON t.id = et.tag_id
         WHERE et.entry_id = e.id),
        ''
    )
FROM entries e
WHERE e.is_deleted = 0;

-- Triggers to keep FTS in sync

-- INSERT trigger
CREATE TRIGGER IF NOT EXISTS entries_fts_insert AFTER INSERT ON entries BEGIN
    INSERT INTO entries_fts(rowid, title, content, tags)
    SELECT 
        NEW.id,
        NEW.title,
        NEW.content,
        COALESCE(
            (SELECT GROUP_CONCAT(t.name, ' ') 
             FROM tags t
             INNER JOIN entry_tags et ON t.id = et.tag_id
             WHERE et.entry_id = NEW.id),
            ''
        );
END;

-- UPDATE trigger
CREATE TRIGGER IF NOT EXISTS entries_fts_update AFTER UPDATE ON entries BEGIN
    UPDATE entries_fts 
    SET title = NEW.title,
        content = NEW.content,
        tags = COALESCE(
            (SELECT GROUP_CONCAT(t.name, ' ') 
             FROM tags t
             INNER JOIN entry_tags et ON t.id = et.tag_id
             WHERE et.entry_id = NEW.id),
            ''
        )
    WHERE rowid = NEW.id;
END;

-- DELETE trigger
CREATE TRIGGER IF NOT EXISTS entries_fts_delete AFTER DELETE ON entries BEGIN
    DELETE FROM entries_fts WHERE rowid = OLD.id;
END;

-- Tag update trigger to update FTS
CREATE TRIGGER IF NOT EXISTS entry_tags_fts_update AFTER INSERT ON entry_tags BEGIN
    UPDATE entries_fts 
    SET tags = (
        SELECT GROUP_CONCAT(t.name, ' ') 
        FROM tags t
        INNER JOIN entry_tags et ON t.id = et.tag_id
        WHERE et.entry_id = NEW.entry_id
    )
    WHERE rowid = NEW.entry_id;
END;

PRAGMA user_version = 2;
