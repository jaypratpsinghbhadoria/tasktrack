# API Notes

All protected endpoints require:
`Authorization: Bearer <jwt>`

## Pagination
List endpoints accept `page` and `limit` query params.
Response shape:
```json
{ "items": [], "page": 1, "limit": 10, "total": 0 }
```

## Ticket Filters
`GET /api/tickets` supports:
- `projectId`
- `status` (`OPEN|IN_PROGRESS|IN_REVIEW|DONE`)
- `priority` (`LOW|MEDIUM|HIGH|URGENT`)
- `assigneeId`
- `page`, `limit`

## Error Shape
```json
{ "error": "message" }
```
