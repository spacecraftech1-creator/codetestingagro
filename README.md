# AgroCare AI Main Dashboard

This project is a React implementation of the AgroCare AI Dashboard design reference. It provides a visual interface for agricultural monitoring, featuring real-time telemetry, soil moisture analysis, alerts, and supplier mapping.

## Features

-   **Live Telemetry**: Real-time display of temperature, humidity, and wind conditions.
-   **Critical Alerts**: Visual notifications for critical conditions like fungal spread risk.
-   **Soil Moisture Chart**: Interactive chart visualizing soil moisture levels over time.
-   **Neural Pathology Sensor**: Control interface for initiating sensor scans.
-   **Analysis Results**: Detailed breakdown of crop health, including disease identification and confidence levels.
-   **Supplier Map**: Interactive map showing nearby suppliers (using `react-leaflet`).
-   **Intelligence Feed**: Scrollable feed of agricultural intelligence reports.
-   **Chat Interface**: Floating AI assistant for quick queries.

## Tech Stack

-   **Framework**: React (with Vite)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS (custom configuration for colors and glassmorphism)
-   **Charts**: Recharts
-   **Maps**: React Leaflet
-   **Icons**: Lucide React

## Getting Started

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## Project Structure

-   `src/components/`: Reusable UI components (Widgets, Charts, Controls).
-   `src/App.tsx`: Main dashboard layout.
-   `src/index.css`: Global styles and Tailwind directives.
-   `tailwind.config.js`: Custom color palette and theme configuration.
