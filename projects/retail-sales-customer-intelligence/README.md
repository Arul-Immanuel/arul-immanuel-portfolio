# Retail Sales & Customer Intelligence

An end-to-end sales analytics project using SQL Server and Power BI. The project explores retail sales performance, customer contribution, product performance, and monthly revenue trends.

## Project overview

- **Database:** SQL Server — `SalesAnalyticsDB`
- **Reporting:** Power BI Desktop
- **Data model:** `DimCustomer`, `DimProduct`, `DimCalendar`, and `FactSales`
- **Analysis:** Revenue, orders, customers, average order value, monthly trends, category performance, top customers, and top products
- **Dashboard theme:** Dark Ruby

## SQL work

The SQL work includes data validation, primary and foreign key relationships, and analytical views:

- `vw_RetailSales`
- `vw_MonthlySales`
- `vw_CategoryPerformance`
- `vw_TopCustomers`
- `vw_ProductPerformance`
- `vw_CustomerContribution`
- `vw_YearlySalesGrowth`

## Power BI dashboard

The dashboard includes KPI cards, a monthly revenue trend, revenue by product category, top 10 customers, top 10 products, and a year slicer.

## Data and transparency

The original project data is based on sample AdventureWorks-derived exports from the source repository. The year labels were shifted for this portfolio exercise, and additional 2026 transactions were generated for demonstration. The added 2026 transactions and their seasonal revenue adjustments are **simulated**, not actual company sales. The 2024–2026 labels should not be interpreted as verified historical sales periods.

## Files

- `SQL/` — SQL scripts for validation, relationships, views, and data preparation
- `PowerBI/` — Power BI report file (`.pbix`)
- `Dashboard-Screenshots/` — dashboard screenshots
- `Theme/` — Power BI theme JSON

## Source

The starter project and exported datasets were obtained from [AsifRashid01/SalesAnalysis_SQL_PowerBI](https://github.com/AsifRashid01/SalesAnalysis_SQL_PowerBI). This repository documents the modifications and analysis carried out for this portfolio project.
