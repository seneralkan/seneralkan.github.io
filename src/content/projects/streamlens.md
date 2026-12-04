---
title: StreamLens
summary: Open-source Kafka UI that runs inside VS Code. Manage clusters, topics, consumer groups and messages without a Docker image or a separate tool.
stack: [TypeScript, React, VS Code API, KafkaJS, Schema Registry]
year: 2026
repo: https://github.com/seneralkan/streamlens
image: https://raw.githubusercontent.com/seneralkan/streamlens/HEAD/resources/demo/consume.gif
imageAlt: StreamLens in VS Code, consuming the orders topic live, with the cluster tree on the left, deserializer settings and a table of partitions, offsets, timestamps and keys
imageWidth: 1200
imageHeight: 713
featured: true
order: 1
---

Working with Kafka usually means switching to a separate UI or starting a Docker image just to look at a topic. StreamLens puts that whole workflow in the editor: a TreeView in the Activity Bar for navigation, and React webview panels for the detailed views.

## What it does

- **Clusters:** add a connection with bootstrap brokers and optional SASL/SSL. Credentials go to VS Code `SecretStorage`, never to settings or the workspace.
- **Consume:** JSON and Avro messages (decoded through Schema Registry), live, with offset and timestamp seeking and per-column filters.
- **Produce:** key, value and headers, with a choice of serializer. Results show the partition and offset.
- **Consumer groups:** per-partition lag bars, and a preview of an offset reset before it is applied.
- **Security and brokers:** browse ACLs by principal, resource, operation and permission, and see each broker config value and where it comes from.

Each topic, consumer, producer and schema opens in its own editor tab, styled like the rest of VS Code.
