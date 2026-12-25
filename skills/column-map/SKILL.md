---
name: column-map
description: Trace dbt columns from upstream inputs to model outputs, show renames and transformations, and optionally compare two versions. Use for column lineage, dropped-column reviews, or model comparisons.
---

# Column map

Deliver a readable HTML table and a CSV when useful. Work from compiled SQL, the matching dbt manifest, source metadata, and model documentation. Use the project's normal development profile.

1. Resolve the requested models and revisions. Compile each comparison version in its own work area. Record the revisions and compile context and explain unresolved models or relations.
2. Trace columns through aliases, CTEs, joins, filters, derived expressions, and wildcard expansion where schema metadata allows. Classify each result as retained, renamed, transformed, used only in joins or filters, left out, or unresolved. Show multiple destinations when a column contributes to more than one output.
3. Align cross-version results by upstream relation and column. Distinguish absent columns from unresolved lineage. Label discrepancies between compiled SQL and any authorized deployed schema check.
4. Base omission reasons on model documentation or SQL. Collect profiling evidence only with authorized access and scan scope. Label measured findings separately from documented intent.
5. Provide model and result filters, upstream and output ordering, and an optional relationship diagram if requested. Verify representative joins, filters, wildcard expansion, aliases, and comparison labels.
