

# 🌤️ WeatherNow – Weather Dashboard

A responsive weather dashboard built with **React 19, Bootstrap 5, and the Open-Meteo API**. Search for any city and explore its current weather conditions, hourly forecast, and 7-day weather forecast through a clean and interactive interface.

## ✨ Features

- **City Search:** Search for cities around the world and retrieve their weather information.
- **Current Weather:** View current temperature, weather conditions, and feels-like temperature.
- **Hourly Forecast:** Check temperature, weather conditions, and precipitation probability for the upcoming 24 hours.
- **Unit Conversion:** Temperature unit conversion(Celsius/Fahrenheit).
- **7-Day Forecast:** View daily weather conditions along with maximum and minimum temperatures.
- **Weather Details:** Get additional information such as humidity, wind speed, and precipitation.
- **Dark Mode:** Switch between light and dark themes for a comfortable viewing experience.
- **Theme Persistence:** Remembers the selected theme using browser local storage.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **Loading Skeleton:** Displays placeholder content while weather information is being fetched.
- **Error Handling:** Handles invalid city searches and API request failures.

## 🛠️ Tech Stack

| Technology        | Purpose                           |
| ----------------- | --------------------------------- |
| React 19          | Component-based UI development    |
| JavaScript (ES6+) | Application logic                 |
| Bootstrap 5       | Responsive layouts and styling    |
| Bootstrap Icons   | Icons and visual elements         |
| Open-Meteo API    | Weather and geocoding data        |
| React Hooks       | State management and side effects |
| Vite              | Development server and build tool |
| CSS3              | Additional custom styling         |

## 🌐 API Integration

This project uses the free **Open-Meteo API**, which does not require an API key for standard non-commercial use.

Two API services are used:

### 1. Geocoding API

Converts a city name into geographical coordinates (latitude and longitude).

`https://geocoding-api.open-meteo.com/v1/search`

### 2. Weather Forecast API

Retrieves weather information using the geographical coordinates.

`https://api.open-meteo.com/v1/forecast`

The application fetches:

- Current weather conditions
- Hourly temperature and precipitation probability
- Daily minimum and maximum temperatures
- Daily weather codes, sunrise, and sunset

**API Documentation:** [https://open-meteo.com/](https://open-meteo.com/)

## 📂 Project Structure

```text
weather-dashboard/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── WeatherDetails.jsx
│   │   ├── HourlyForecast.jsx
│   │   ├── WeeklyForecast.jsx
│   │   ├── LoadingSkeleton.jsx
│   │   └── Footer.jsx
│   │
│   ├── hooks/
│   │   └── useWeather.js
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── utils/
│   │   └── weatherUtils.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```



## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/VARUN-SD/weather-dashboard.git
```

### 2. Navigate to the project directory

```bash
cd weather-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Vite will display a local development URL, usually:

```text
http://localhost:5173
```

## 🧠 React Concepts Practiced

This project helped me strengthen my understanding of:

- **Functional Components:** Building reusable UI components.
- **Props:** Passing weather data between parent and child components.
- **useState:** Managing application state, search input, loading state, errors, and theme preferences.
- **useEffect:** Handling side effects such as saving theme preferences.
- **useCallback:** Memoizing function references where needed.
- **Custom Hooks:** Separating weather-fetching logic into a reusable `useWeather` hook.
- **Conditional Rendering:** Displaying loading states, error messages, and weather information based on application state.
- **Array Methods:** Using `map()` and `slice()` to transform and display API data.
- **Component Reusability:** Creating reusable components such as `WeatherCard`.
- **Async/Await and Fetch API:** Fetching and handling asynchronous API responses.
- **Local Storage:** Persisting the selected theme across browser refreshes.

## 📱 Responsive Design

The dashboard uses Bootstrap's grid system and responsive utility classes to adapt its layout across different screen sizes.


## 👨‍💻 Author

**Varun**

- GitHub: [https://github.com/VARUN-SD]

## 📄 License

This project is open-source and available for educational and personal use. Check the Open-Meteo terms for API usage conditions.
