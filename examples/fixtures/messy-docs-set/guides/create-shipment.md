---
title: Create a shipment
---

# Create a shipment

Create a ParcelKit shipment when you accept a parcel.

1. Send `POST /v1/shipments` with the parcel weight.
2. Store the returned `shipment_id`.
3. Print the label from the response.
