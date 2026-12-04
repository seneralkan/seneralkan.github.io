---
title: NYC Taxi streaming pipeline
summary: Streaming ETL with a live Kibana dashboard, plus on-the-fly trip-duration prediction routed to Kafka topics, on the NYC Taxi dataset.
stack: [Python, Apache Spark, Kafka, Elasticsearch, Kibana, HDFS]
year: 2022
repo: https://github.com/seneralkan/nyc-taxi
order: 5
---

A data engineering and machine learning project built on the NYC Taxi Trip Duration dataset, replayed as a real-time stream.

## Data engineering

A data generator streams the dataset into a Kafka topic. Spark Streaming runs the ETL, writes to Elasticsearch and HDFS, and Kibana shows a live dashboard of the trips as they arrive.

## Machine learning on the stream

A model trained on the historical data predicts the estimated time of arrival for each incoming trip. Spark scores the stream and routes each record to a different Kafka topic based on the predicted ETA.
