# Warsaw Beauty Salons

A full-stack web application for collecting, viewing, and managing data about top-rated beauty salons in Warsaw.

The application fetches 100 unique beauty salons across 6 major districts of Warsaw using the Google Places API and stores the data locally in a SQLite database for fast subsequent access.

---

## Technology Stack

### Backend
- ASP.NET Core (.NET 10)
- Entity Framework Core

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Database
- SQLite

### External API
- Google Places API (New Text Search API)

---
## Engineering Decisions

During development, several technical challenges were addressed to ensure data quality and application stability:

1. **Bypassing the Google API Hard Limits:**
   * *Challenge:* The Google Places API restricts single search queries to a maximum of 20 results per page and has a hard cap of 60 results overall.
   * *Solution:* To guarantee a list of 100 salons the backend makes localized queries across 6 specific Warsaw districts (e.g., Śródmieście, Mokotów, Wola). 

2. **Handling Missing and Inconsistent Data (Price Levels):**
   * *Challenge:* Google rarely collects the `priceLevel` attribute for beauty salons.
   * *Solution:* Missing prices are saved as `"Not specified"` on the backend and rendered as an `N/A` badge on the frontend, keeping the UI intact without misleading the user.

3. **District Normalization:**
   * *Challenge:* Sometimes Google's `addressComponents` do not return a district name.
   * *Solution:* The backend intelligently falls back to the `RequestedDistrict` used in the initial query, ensuring no salon is left "orphaned" without a district.

---

---

## Prerequisites

Before running the application, make sure you have installed:

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18 or newer)
- A valid Google Maps API key with the **Places API** enabled

---

## Project Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <project-folder>
````

---

## Backend Setup

Navigate to the backend project folder:

```bash
cd SumUp.Server
```

### Configure Google API Key

For security reasons, the API key is not included in the repository.

Create a file named:

```text
appsettings.Development.json
```

Add the following content:

```json
{
  "GooglePlacesAPI": "YOUR_ACTUAL_GOOGLE_API_KEY_HERE"
}
```

### Run the Backend

```bash
dotnet run
```

The backend server will start automatically.

> On the first launch, the application will automatically create the `places.db` SQLite database.

---

## Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd sumup.client
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## First Launch Notes

During the very first launch, the initial API request may take approximately **2–3 seconds** because the backend fetches and stores salon data from Google Places API.

After the data is cached in SQLite, subsequent reloads will be significantly faster.

---

## Database

The project uses a local SQLite database:

```text
places.db
```

The database is automatically generated during the first application startup.

---

## Future Improvements:
1. **Database Migration to PostgreSQL:** Swap SQLite for a more robust relational database and implement proper Entity Framework Migrations.

2. **Unit & Integration Tests:** Add  tests for backend data deduplication logic and Jest Testing Library tests to ensure UI components render correctly with missing data.

3. **Dockerization:** Wrap both the frontend and backend into docker for easier deployments.

