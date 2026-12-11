# API reference examples (craft)

Open with `tech-writing-craft.md`. Mirror OpenAPI; fictional ParcelKit paths.

## Endpoint stub

### Create shipment

`POST /v1/shipments`

Creates a shipment and returns `shipment_id`.

#### Request body

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `to_location` | string | yes | Destination label |
| `metadata` | object | no | Partner key/value map |

#### Responses

| Code | Meaning |
| --- | --- |
| `201` | Created |
| `401` | Invalid API key |

Never invent status codes or fields absent from OpenAPI/ledger.
