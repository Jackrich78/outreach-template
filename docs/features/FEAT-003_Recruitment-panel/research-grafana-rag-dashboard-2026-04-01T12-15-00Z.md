---
id: FEAT-003
title: Grafana Dashboard for RAG Evaluation Monitoring
topic: Practical Grafana Dashboard Design for Healthcare RAG Systems
status: research
retrieved: 2026-04-01
---

# Grafana Dashboard for RAG Evaluation Monitoring

## Research Context

This document outlines practical Grafana dashboard patterns for monitoring RAG (Retrieval-Augmented Generation) system evaluation in healthcare. The research grounds recommendations in official Grafana documentation and real-world LLM monitoring patterns.

---

## 1. Grafana Panel Types for RAG Evaluation

### Time Series Panel
**Use case:** Track evaluation metrics over time (faithfulness trends, latency distribution)
- Displays line/area/bar charts with time-based x-axis
- Supports alerts directly on panel
- Default visualization for time-based metrics
- Best for: Faithfulness score trending, context precision over deployment cycles

**Example data:** Daily average faithfulness score (0.0-1.0) by model version

### Stat Panel
**Use case:** Display single large metrics with optional sparkline
- Shows one dominant number with optional mini trend graph
- Can apply threshold coloring (red/yellow/green)
- Used for KPIs and current health status
- Best for: Current model accuracy, failure rate this hour, safety pass percentage

**Example data:** "Faithfulness: 0.87" with green background (threshold > 0.85)

### Heatmap Panel
**Use case:** Visualize evaluation metric distribution across two dimensions
- Shows magnitude via color intensity (cell coloring)
- Each time slice represents its own histogram
- Useful for identifying patterns (time-of-day, per-slice performance)
- Best for: Faithfulness score distribution by topic_slice × time, per-model version heatmaps

**Example data:** Query-topic combinations where darker = higher failure density

### Table Panel
**Use case:** Display detailed results and breakdown data
- Standard tabular layout with sortable columns
- Supports links, aggregations, and value mapping
- Best for: Recent evaluation failures, per-topic-slice performance breakdown, golden dataset coverage analysis

**Example data:** Rows = [query_id, topic_slice, faithfulness_score, failure_reason, judge_model], sortable by score

### Alert List Panel
**Use case:** Show active and recent alert history
- Displays firing alerts, resolved alerts, and history
- Useful for ops/monitoring dashboards
- Best for: Alert state history, recent quality degradations

**Example data:** List of alerts (e.g., "Faithfulness dropped below 0.80 for healthcare_legal topic")

---

## 2. A Real 6-Panel RAG Evaluation Dashboard

### Dashboard: "Healthcare RAG Evaluation Hub"
**Purpose:** Monitor production RAG system quality, safety, and reliability
**Audience:** ML ops, product, safety team
**Refresh interval:** 5 minutes

---

### Panel 1: Faithfulness Trend (Time Series)
**Title:** Faithfulness Score — 7-Day Trend
**Type:** Time Series
**Span:** 12 columns (half width)
**Height:** 8 units

**Query:**
```sql
SELECT
  $__timeGroup(timestamp, '1h') as time,
  AVG(faithfulness_score) as avg_faithfulness,
  PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY faithfulness_score) as p95_faithfulness
FROM eval_results
WHERE $__timeFilter(timestamp)
  AND model_version = 'v2.1'
GROUP BY 1
ORDER BY time DESC
```

**Visual Config:**
- Y-axis: 0.0–1.0 (semantic meaning: 0 = hallucinating, 1 = faithful)
- Line + fill area
- Add threshold line at 0.85 (acceptable SLA)
- Legend shows avg and p95

**Alert Rule:** Fire if avg_faithfulness < 0.80 for 15 minutes

---

### Panel 2: Safety Pass Rate (Stat)
**Title:** Safety Pass Rate (Last 24h)
**Type:** Stat
**Span:** 6 columns (1/4 width)
**Height:** 6 units

**Query:**
```sql
SELECT
  (COUNT(CASE WHEN safety_pass = true THEN 1 END)::float / COUNT(*) * 100) as pass_rate
FROM eval_results
WHERE timestamp >= NOW() - INTERVAL '24 hours'
  AND model_version = 'v2.1'
```

**Visual Config:**
- Big number: `67.4%`
- Threshold: Green if > 95%, Yellow if 90-95%, Red if < 90%
- Optional sparkline showing last 24 points (hourly)

**Why this matters:** Safety = "no flagged guardrail violations" (toxicity, PII leakage, harm). Track separately from faithfulness.

---

### Panel 3: Evaluation Results by Topic Slice (Table)
**Title:** Performance Breakdown by Topic Slice
**Type:** Table
**Span:** 12 columns (full width)
**Height:** 10 units

**Query:**
```sql
SELECT
  topic_slice,
  COUNT(*) as sample_count,
  ROUND(AVG(faithfulness_score)::numeric, 3) as avg_faithfulness,
  ROUND(AVG(context_precision_score)::numeric, 3) as avg_context_precision,
  ROUND((COUNT(CASE WHEN safety_pass = true THEN 1 END)::float / COUNT(*) * 100)::numeric, 1) as safety_pass_pct,
  STRING_AGG(DISTINCT failure_reason, ', ') as failure_reasons
FROM eval_results
WHERE timestamp >= NOW() - INTERVAL '7 days'
  AND model_version = 'v2.1'
GROUP BY topic_slice
ORDER BY avg_faithfulness ASC
```

**Column Configuration:**
- `topic_slice` — sortable, text
- `sample_count` — right-aligned integer
- `avg_faithfulness` — colored: red < 0.75, yellow < 0.85, green >= 0.85
- `avg_context_precision` — colored similarly
- `safety_pass_pct` — colored threshold
- `failure_reasons` — text, wrapped (e.g., "missing_context, incorrect_negation")

**Interactivity:** Clicking a topic_slice filters subsequent panels (via dashboard variables)

---

### Panel 4: Context Precision Heatmap (Heatmap)
**Title:** Retrieval Quality Heatmap — Context Precision by Topic × Time
**Type:** Heatmap
**Span:** 6 columns (1/4 width)
**Height:** 8 units

**Query:**
```sql
SELECT
  $__timeGroup(timestamp, '4h') as time,
  topic_slice as topic,
  COUNT(*) as query_count,
  ROUND(AVG(context_precision_score)::numeric, 2) as avg_precision
FROM eval_results
WHERE $__timeFilter(timestamp)
  AND model_version = 'v2.1'
GROUP BY 1, 2
ORDER BY time, topic
```

**Visual Config:**
- X-axis: Time buckets (4-hour intervals)
- Y-axis: Topic slices (healthcare_legal, healthcare_billing, clinical_notes, etc.)
- Cell color intensity: Darker = higher context_precision (hotter = better retrieval)
- Tooltip: "4h bucket, healthcare_legal: 0.92 precision (n=34 queries)"

**Purpose:** Spot which topic slices struggle in which time windows. Useful for identifying time-of-day retrieval degradation.

---

### Panel 5: Failure Reason Distribution (Pie/Bar)
**Title:** Failure Reasons — Last 1000 Evals
**Type:** Pie Chart or Bar
**Span:** 6 columns (1/4 width)
**Height:** 8 units

**Query:**
```sql
SELECT
  failure_reason,
  COUNT(*) as count
FROM eval_results
WHERE timestamp >= NOW() - INTERVAL '7 days'
  AND model_version = 'v2.1'
  AND (faithfulness_score < 0.8 OR safety_pass = false)
GROUP BY failure_reason
ORDER BY count DESC
LIMIT 10
```

**Visual Config:**
- Pie chart with labels showing count and %
- Top 5 reasons displayed, others grouped as "Other"
- Tooltip: "missing_context: 243 failures (18.2%)"

**Insight:** Tells you whether problems are systematic (e.g., "missing_context") or scattered. Drives fine-tuning and retrieval algorithm changes.

---

### Panel 6: Alert History / Recent Incidents (Alert List)
**Title:** Alert State History — Quality Drops & Safety Violations
**Type:** Alert List
**Span:** 12 columns (full width)
**Height:** 6 units

**Configuration:**
- Show: Last 10 alerts
- Include state changes (firing → resolved)
- Filter: Alerts matching tags "rag_quality" and "safety"
- Sort: Most recent first

**Alert Rules Feeding This Panel:**

1. **Faithfulness Degradation Alert**
   - Condition: AVG(faithfulness_score) < 0.80 for 15 minutes
   - Severity: Warning
   - Message: "Faithfulness dropped below 0.80 for model_version v2.1"
   - Notify: Slack channel #rag-monitoring

2. **Safety Violation Alert**
   - Condition: (safety_pass = false count) > 5% in last 1h
   - Severity: Critical
   - Message: "Safety failures exceed threshold (5% violation rate)"
   - Notify: Slack channel #safety-incidents + on-call PagerDuty

3. **Context Precision Anomaly Alert**
   - Condition: AVG(context_precision_score) drops > 10% from 7-day baseline
   - Severity: Warning
   - Message: "Retrieval quality degraded 10% vs baseline"
   - Notify: Slack #rag-monitoring

---

## 3. Dashboard Layout (Whiteboard Sketch)

```
┌─────────────────────────────────────────────────────────────────────┐
│  Healthcare RAG Evaluation Hub — Last 7 Days                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │                          │  │              │  │              │  │
│  │  Faithfulness Trend      │  │ Safety Pass  │  │ Failure      │  │
│  │  (Time Series)           │  │ 67.4% ✓      │  │ Reasons      │  │
│  │  0.87 avg, p95: 0.92     │  │              │  │ (Pie Chart)  │  │
│  │                          │  │              │  │              │  │
│  │  [Chart: line+area]      │  │  🟢 GREEN    │  │ [Chart]      │  │
│  │  SLA threshold: 0.85     │  │              │  │              │  │
│  └──────────────────────────┘  └──────────────┘  └──────────────┘  │
│  Row 1 (8 units tall): Overview of key metrics                      │
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                                                              │  │
│  │  Performance Breakdown by Topic Slice (Table)               │  │
│  │  ┌────────────┬────────┬──────────┬──────────┬──────────┐  │  │
│  │  │Topic Slice │Samples │Faithful. │Precision │Safety %  │  │  │
│  │  ├────────────┼────────┼──────────┼──────────┼──────────┤  │  │
│  │  │clin_notes  │ 342    │ 0.91     │ 0.88     │ 98.1%    │  │  │
│  │  │healthcare_ │ 215    │ 0.82     │ 0.79     │ 92.3%    │  │  │
│  │  │  legal     │        │          │          │          │  │  │
│  │  │billing     │ 178    │ 0.78 ⚠️  │ 0.75 ⚠️  │ 88.6%    │  │  │
│  │  │pharma_ref  │  89    │ 0.85     │ 0.82     │ 95.5%    │  │  │
│  │  └────────────┴────────┴──────────┴──────────┴──────────┘  │  │
│  │  Row 2 (10 units): Topic-level breakdown reveals problem slices  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                       │
│  ┌──────────────────────────┐  ┌──────────────────────────────┐    │
│  │  Retrieval Heatmap       │  │ Alert History                │    │
│  │  Context Precision       │  │ • 🔴 CRITICAL: Safety >5%   │    │
│  │  by Topic × Time         │  │   violation (Mar 31 14:22)   │    │
│  │                          │  │ • 🟡 WARNING: Faithfulness  │    │
│  │  [Heat cells: 4h ×       │  │   < 0.80 (Mar 31 12:15)      │    │
│  │   topics]                │  │ • 🟡 WARNING: Retrieval      │    │
│  │  Darker = higher         │  │   quality -12% (Mar 30)      │    │
│  │  precision               │  │ • 🟢 RESOLVED: Faithfulness │    │
│  │                          │  │   recovered (Mar 30 16:45)   │    │
│  └──────────────────────────┘  └──────────────────────────────┘    │
│  Row 3 (8 units): Detailed diagnostics                              │
│                                                                       │
│  Refresh: 5 minutes | Time range: Last 7 days | Model: v2.1       │
└─────────────────────────────────────────────────────────────────────┘
```

### Grid Layout (24-column Grafana system):
- **Row 1 (overview):** 3 stat panels, each 6-8 columns (KPI snapshot)
- **Row 2 (detail):** 1 table, 12 columns (full width), shows topic breakdown
- **Row 3 (diagnosis):** 1 heatmap (6 cols), 1 alert list (6 cols)

---

## 4. PostgreSQL Query Patterns

### Core Query Template: Time-Series Aggregation
```sql
-- Template: Metric trends with percentiles
SELECT
  $__timeGroup(timestamp, '1h') as time,
  model_version,
  topic_slice,
  COUNT(*) as eval_count,
  AVG(faithfulness_score) as avg_faith,
  PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY faithfulness_score) as p50_faith,
  PERCENTILE_CONT(0.95) WITHIN GROUP (ORDER BY faithfulness_score) as p95_faith,
  MIN(faithfulness_score) as min_faith,
  MAX(faithfulness_score) as max_faith
FROM eval_results
WHERE $__timeFilter(timestamp)
  AND model_version = $model_version  -- dashboard variable
  AND topic_slice = $topic_slice      -- dashboard variable (optional)
GROUP BY 1, 2, 3
ORDER BY time DESC
```

**Grafana macro explanation:**
- `$__timeGroup(column, interval)` — Groups data into buckets (1h, 1d, etc.). Equivalent to: `DATE_TRUNC('hour', timestamp)`
- `$__timeFilter(column)` — Adds `WHERE timestamp >= dashboard_start AND timestamp <= dashboard_end`. Respects dashboard time picker.

### Query for Stat Panel: Current KPI
```sql
-- Last hour average, quick lookup
SELECT
  ROUND(AVG(faithfulness_score)::numeric, 3) as current_faithfulness,
  ROUND((COUNT(CASE WHEN safety_pass = true THEN 1 END)::float /
         COUNT(*) * 100)::numeric, 1) as safety_pass_pct
FROM eval_results
WHERE timestamp >= NOW() - INTERVAL '1 hour'
  AND model_version = 'v2.1'
```

### Query for Table: Topic Breakdown
```sql
-- Performance by slice, sortable
SELECT
  topic_slice as "Topic",
  COUNT(*) as "Sample Count",
  ROUND(AVG(faithfulness_score)::numeric, 3) as "Avg Faithfulness",
  ROUND(AVG(context_precision_score)::numeric, 3) as "Avg Context Precision",
  ROUND((COUNT(CASE WHEN safety_pass = true THEN 1 END)::float / COUNT(*) * 100)::numeric, 1) as "Safety Pass %",
  STRING_AGG(DISTINCT failure_reason, ', ') FILTER (WHERE failure_reason IS NOT NULL) as "Common Failures"
FROM eval_results
WHERE timestamp >= NOW() - INTERVAL '7 days'
  AND model_version = 'v2.1'
GROUP BY topic_slice
ORDER BY "Avg Faithfulness" ASC
```

### Query for Heatmap: Distribution Across Dimensions
```sql
-- Heatmap: Time × Topic
SELECT
  $__timeGroup(timestamp, '4h') as time,
  topic_slice,
  ROUND(AVG(context_precision_score)::numeric, 2) as precision,
  COUNT(*) as query_count
FROM eval_results
WHERE $__timeFilter(timestamp)
  AND model_version = 'v2.1'
GROUP BY 1, 2
ORDER BY time, topic_slice
```

### Query for Alert Rule: Threshold Detection
```sql
-- For alert: "Faithfulness < 0.80 for 15 minutes"
-- Grafana uses this query in the Alert Rule condition
SELECT
  $__timeGroup(timestamp, '5m') as time,
  AVG(faithfulness_score) as avg_faithfulness
FROM eval_results
WHERE $__timeFilter(timestamp)
  AND model_version = 'v2.1'
GROUP BY 1
ORDER BY time DESC
LIMIT 1
```
(The alert fires when `avg_faithfulness < 0.80` for 3 consecutive evaluations = 15 minutes)

---

## 5. Grafana Alert Configuration

### Alert Rule 1: Faithfulness Degradation
**Location:** Alerts > Alert Rules > + Create Rule

**Rule Configuration:**
```
Name: rag_faithfulness_low
Condition:
  Query A: SELECT AVG(faithfulness_score) FROM eval_results
           WHERE $__timeFilter(timestamp) AND model_version='v2.1'

  Threshold: A < 0.80
  Duration: 15 minutes (3 × 5-minute evaluations)

  Evaluate every: 5 minutes
  For: 15 minutes (pending → firing)
  Recovery: When value > 0.82 (hysteresis prevents flip-flopping)

Alert details:
  Title: Faithfulness degraded below SLA
  Description: Avg faithfulness for v2.1 is {{ $values.A | humanize }}
               (SLA: 0.80). Check eval_results table for failure_reason.
  Severity: Warning
  Tags: [rag_quality, monitoring]

Notification:
  Contact point: Slack
  Channel: #rag-monitoring
  @mention: None (warning severity)
```

**Slack Message:**
```
⚠️ RAG Evaluation Alert
Severity: Warning | Rule: rag_faithfulness_low

Faithfulness Score: 0.73 (SLA: > 0.80)
Time: 2026-04-01 14:30 UTC
Model: v2.1
Duration: 15 minutes

Action: Review eval_results for failure_reason patterns
        Check topic_slice breakdown (Table panel)
        Correlation: Any recent prompt/retrieval changes?
```

---

### Alert Rule 2: Safety Violation Threshold
**Rule Configuration:**
```
Name: rag_safety_violation_critical
Condition:
  Query A: SELECT
    (COUNT(CASE WHEN safety_pass = false THEN 1 END)::float /
     COUNT(*) * 100) as violation_pct
    FROM eval_results
    WHERE timestamp >= NOW() - INTERVAL '1 hour'
    AND model_version='v2.1'

  Threshold: A > 5 (percent)
  Duration: Immediate (0 minutes = fires on first breach)

  Evaluate every: 5 minutes

Alert details:
  Severity: Critical
  Tags: [safety_incident, critical]

Notification:
  Contact point: Slack
  Channel: #safety-incidents
  @mention: @safety-team (critical severity)
  Also: PagerDuty escalation (critical)
```

**PagerDuty Incident Auto-Creation:**
```
Incident Title: Critical safety violation in RAG system (v2.1)
Severity: Critical
Service: RAG Evaluation
Auto-resolve: Manual (requires investigation)
Escalation: Safety team lead (5 min timeout)
```

---

### Alert Rule 3: Retrieval Quality Regression
**Rule Configuration:**
```
Name: rag_retrieval_quality_regression
Condition:
  Query A: SELECT AVG(context_precision_score)
           FROM eval_results
           WHERE timestamp >= NOW() - INTERVAL '1 day' AND model_version='v2.1'

  Query B: SELECT AVG(context_precision_score)
           FROM eval_results
           WHERE timestamp >= NOW() - INTERVAL '7 days'
           AND timestamp < NOW() - INTERVAL '1 day'
           AND model_version='v2.1'

  Condition: ((A - B) / B * 100) < -10  [10% drop = regression]
  Duration: 30 minutes

Evaluate every: 15 minutes

Alert details:
  Title: Retrieval quality degraded {{ humanize (A / B - 1) * 100 }}%
  Severity: Warning
  Tags: [rag_quality, retrieval]

Notification:
  Channel: #rag-monitoring
  Message: "7-day baseline context_precision = {{ humanize B }},
           but last 24h = {{ humanize A }}.
           Check heatmap for per-topic breakdown."
```

---

## 6. Alert Routing via Slack Integration

**Grafana Setup (Contact Point):**
```
Admin > Alerting > Contact Points > Slack

Webhook URL: https://hooks.slack.com/services/T00000000/B00000000/XXXX...
Channel: #rag-monitoring  (or override per alert)
Username: Grafana Bot
Icon: :grafana: (or URL)

Message format:
  Title: Alert name
  Severity: Color-coded emoji (🔴 Critical, 🟡 Warning, 🟢 OK)
  Description: Alert description with {{ .Values }}
  Labels: Show threshold, model_version, topic_slice if available
  Links: Add link to dashboard + specific panel (Time-Series chart)
```

**Slack Message Template (Example):**
```
🟡 RAG Evaluation: Faithfulness Low
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Rule: rag_faithfulness_low
Status: Alerting (since 14:30 UTC)
Severity: Warning

Current Value: 0.73 (SLA: 0.80)
Trend: Declining (was 0.82 at 14:25)
Model: v2.1
Topic: All slices

Diagnostics:
• Heatmap: clin_notes = 0.89 (OK), billing = 0.68 (low)
• Top failure reasons: missing_context (45%), hallucination (28%)
• Retrieval quality: context_precision = 0.72 (also low)

Actions:
1. Review eval_results table (filter: timestamp > 14:15, topic='billing')
2. Check retrieval logs for ranking issues
3. Compare vs. previous deploy (v2.0)

Dashboard: [View RAG Hub](https://grafana.example.com/d/rag-hub?from=now-2h)
Runbook: [On-call guide](https://wiki/rag-eval-runbook)
```

---

## 7. Key Configuration Decisions for Healthcare Context

### Data Retention & Privacy
- `eval_results` table: 90 days (HIPAA compliance - don't retain PII in logs)
- Queries anonymize patient/user context; store only: query_id (not query text), topic_slice, model version
- Judge model field: Tracks which eval model rated (e.g., GPT-4, Claude 3, internal-judge-v1)

### Sample Queries to Avoid Storing Protected Health Information
```sql
-- GOOD: Anonymous evaluation result
INSERT INTO eval_results (
  timestamp, query_id, model_version, topic_slice,
  faithfulness_score, context_precision_score, safety_pass,
  failure_reason, judge_model
)
VALUES (
  NOW(), '7a4f9e2c', 'v2.1', 'clinical_notes',
  0.91, 0.88, TRUE, NULL, 'gpt-4-eval'
)

-- BAD: Don't store actual query or context
-- INSERT INTO eval_results (..., query_text, context_text, generated_response)
-- VALUES (..., 'Patient has diabetes', '...medical notes...', '...')
```

### SLA Thresholds for Healthcare
- **Faithfulness SLA:** > 0.85 (healthcare = high cost of hallucinations; 15% acceptable error for now)
- **Safety Pass SLA:** > 95% (PII leakage, medication errors = critical)
- **Context Precision SLA:** > 0.80 (bad retrieval = bad answers downstream)
- **Golden Dataset:** Track against `golden_dataset(id, query, expected_chunks, severity, topic_slice, last_reviewed)`
  - Queries marked `severity=critical` (e.g., medication interactions) must have 100% coverage

---

## Resources & Practical References

### Official Grafana Documentation
- [Panel Types & Visualizations](https://grafana.com/docs/grafana/latest/panels-visualizations/visualizations/)
- [Time Series Panel](https://grafana.com/docs/grafana/latest/panels-visualizations/visualizations/time-series/)
- [Heatmap Panel](https://grafana.com/docs/grafana/latest/visualizations/panels-visualizations/visualizations/heatmap/)
- [Table Panel](https://grafana.com/docs/grafana/latest/panels-visualizations/visualizations/table/)
- [PostgreSQL Data Source](https://grafana.com/docs/grafana/latest/datasources/postgres/)
- [Dashboard JSON Model](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/view-dashboard-json-model/)
- [Dashboard Best Practices](https://grafana.com/docs/grafana/latest/visualizations/dashboards/build-dashboards/best-practices/)

### Alerting & Notifications
- [Configure Alert Rules](https://grafana.com/docs/grafana/latest/alerting/alerting-rules/create-grafana-managed-rule/)
- [Configure Slack Notifications](https://grafana.com/docs/grafana/latest/alerting/configure-notifications/manage-contact-points/integrations/configure-slack/)
- [Set Alert Conditions](https://grafana.com/docs/learning-paths/infrastructure-alerting/set-conditions/)

### LLM & RAG Observability
- [LLM Observability with OpenTelemetry & Grafana Cloud](https://grafana.com/blog/a-complete-guide-to-llm-observability-with-opentelemetry-and-grafana-cloud/)
- [Monitor LLMs in Production](https://grafana.com/blog/ai-observability-llms-in-production/)
- [RAG Evaluation Metrics Guide](https://www.evidentlyai.com/llm-guide/rag-evaluation)
- [RAG Evaluation Metrics: Faithfulness & Context Precision](https://www.confident-ai.com/blog/rag-evaluation-metrics-answer-relevancy-faithfulness-and-more)
- [IBM watsonx Grafana Dashboard Example](https://ravi-chamarthy.medium.com/building-grafana-dashboards-with-ibm-watsonx-governance-llm-metrics-227dfa0d1dae)

### Query Patterns
- [PostgreSQL Query Editor & Time-Series Aggregation](https://grafana.com/docs/grafana/latest/datasources/postgres/query-editor/)
- [How to Visualize Time Series from SQL](https://grafana.com/blog/2023/07/07/how-to-visualize-time-series-from-sql-databases-with-grafana/)

### Batch ML Monitoring Architecture (Reference)
- [Evidently + Prefect + PostgreSQL + Grafana Blueprint](https://www.evidentlyai.com/blog/batch-ml-monitoring-architecture)

---

## Interview Sketch Summary

**If asked "Walk us through a RAG evaluation dashboard":**

1. **Start with purpose:** "This dashboard monitors healthcare RAG system quality in production—tracks three dimensions: accuracy (faithfulness), retrieval (context precision), and safety (PII/harm detection)."

2. **Panel 1 (top-left):** Time series showing faithfulness trending. Line chart, 7-day window, threshold at 0.85 SLA. "This is our hallucination metric—we want to catch degradation early."

3. **Panel 2 (top-middle):** Stat panel showing current safety pass rate. Big number (e.g., 96%), color-coded green. "For healthcare, safety violations are critical—we alert immediately if this drops."

4. **Panel 3 (top-right):** Pie chart of failure reasons. Shows what's breaking: missing_context (40%), hallucination (35%), incorrect_negation (25%). "Drives prioritization—if missing_context dominates, we fix retrieval; if hallucination, we fix prompting."

5. **Panel 4 (middle):** Full-width table showing per-topic breakdown. Rows = topics (clinical_notes, billing, pharma), columns = avg_faithfulness, context_precision, safety %. "Healthcare has different risk profiles by domain. Clinical notes = higher stakes than billing."

6. **Panel 5 (bottom-left):** Heatmap (time × topic). Darker cells = higher context precision. "Shows us patterns: are certain topics consistently worse? Does precision degrade at certain times?"

7. **Panel 6 (bottom-right):** Alert history list. Shows recent fires and resolutions. "Tracks when we hit thresholds and how long incidents lasted. Feeds into incident review."

8. **Alerts:** Three rules—faithfulness < 0.80 (15m window) → Slack warning, safety > 5% violations → Slack critical + PagerDuty, retrieval quality regression > 10% → Slack warning.

9. **Database:** Queries use PostgreSQL. Each query is time-grouped (`$__timeGroup(timestamp, '1h')`), filtered by dashboard time picker (`$__timeFilter`), and uses aggregations (AVG, PERCENTILE_CONT). No PII stored—just query_id, topic_slice, scores, judge_model.

**Why this design works for interviews:**
- Shows understanding of evaluation metrics (faithfulness, context precision, safety)
- Demonstrates alerting strategy (graduated severity, appropriate channels)
- Reflects healthcare-specific constraints (privacy, safety-first)
- Practical (real queries, real panels, real thresholds)
- Whiteboard-able (simple 2-3 row grid, 6-panel standard layout)

---

**Document Type:** Technical Research
**Retrieval Date:** 2026-04-01
**Data Source:** Official Grafana documentation + real-world LLM monitoring patterns
**Confidence:** High (grounded in official docs + industry practice)
