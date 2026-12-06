# Vistula Task Manager Extended

**Student ID:** 79792
**Live app:** https://79792.github.io/vistula-task-manager-extended/
**Statistics:** https://79792.github.io/vistula-task-manager-extended/statistics.html

Task manager built with HTML/CSS/JS, hosted on GitHub Pages, data stored in Supabase (PostgreSQL) via the REST API.

## Database structure

**categories**
| Column | Type | Notes |
|---|---|---|
| id | BIGINT | Primary key, identity |
| name | TEXT | NOT NULL |

**tasks**
| Column | Type | Notes |
|---|---|---|
| id | BIGINT | Primary key, identity |
| title | TEXT | NOT NULL |
| description | TEXT | optional |
| completed | BOOLEAN | default false |
| category_id | BIGINT | FK → categories.id |

Full SQL: [database.sql](database.sql)

## Relationship

One-to-many: one category can have many tasks, each task belongs to one category.
`tasks.category_id` is a foreign key referencing `categories.id`, so a task can only point to an existing category.

## Example REST API requests

```
GET    /rest/v1/categories?select=*
POST   /rest/v1/categories            body: {"name":"Sport"}
GET    /rest/v1/tasks?select=*,categories(name)
GET    /rest/v1/tasks?category_id=eq.1
GET    /rest/v1/tasks?completed=eq.false
GET    /rest/v1/tasks?category_id=eq.1&completed=eq.false
PATCH  /rest/v1/tasks?id=eq.1         body: {"title":"New title","category_id":2}
DELETE /rest/v1/tasks?id=eq.1
```

Headers: `apikey: <anon key>`, `Authorization: Bearer <anon key>`, `Content-Type: application/json`.

## Pull Requests

- Statistics page in my repo (by partner): https://github.com/79792/vistula-task-manager-extended/pull/1
- Statistics page in partner's repo (by me): https://github.com/PARTNER/vistula-task-manager-extended/pull/1
