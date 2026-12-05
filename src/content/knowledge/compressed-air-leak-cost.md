---
title: Estimate compressed air leak costs
description: Turn a leak survey reading into an annual electricity cost estimate and use it to prioritize repairs.
category: Energy monitoring
related:
  label: Open the compressed air leak cost estimator
  href: /enghub/tools/compressed-air-leak-cost-estimator/
---

## Collect four inputs

1. **Estimated leak flow (m³/min).** Use the flow estimate from a leak survey at normal operating pressure. For a group of leaks, add estimates taken on the same flow basis.
2. **Compressor specific power (kW per m³/min).** Use representative compressor package input power divided by delivered airflow at the operating pressure, or use comparable performance data. Match the flow reference conditions used in the leak survey.
3. **Hours under pressure per year.** Count the hours the leaking section stays pressurized, including idle shifts and weekends when applicable.
4. **Electricity rate (₹/kWh).** Use the site's energy charge per kWh for the relevant operating hours.

## Calculate annual electricity use and cost

Multiply leak flow by compressor specific power to estimate the electrical load attributable to the leak. Multiply that load by annual hours under pressure to get annual kWh. Multiply annual kWh by the electricity rate to get annual energy cost.

For a leak of **0.25 m³/min** supplied at **6 kW per m³/min**, the estimated electrical load is **1.5 kW**. At **6,000 hours under pressure**, that is **9,000 kWh per year**. At **₹8 per kWh**, the estimated annual energy cost is **₹72,000**.

## Use the estimate to prioritize repairs

Record the leak location, survey pressure, flow estimate, and annual cost in the work order. Use the estimate to rank repairs. After repairs, verify that the leak is gone and compare compressor electricity use under similar production and pressure conditions. Realized savings depend on how the compressor controls respond to the lower air demand. [U.S. Department of Energy guidance on minimizing compressed air leaks](https://www.energy.gov/sites/prod/files/2014/05/f16/compressed_air3.pdf)
