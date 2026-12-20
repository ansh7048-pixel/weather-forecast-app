# Weather Forecast App - Academic / Practice Project

> B.Tech final-year level practice project for learning API integration. Weather data comes from a third-party API in the full version.

## Overview
A weather app that shows current conditions and a multi-day forecast for a searched city, with clean cards for temperature, humidity, wind and conditions.

## Problem
People plan travel and daily activities around weather. This project practises consuming a real REST API, handling loading/error states and presenting data clearly.

## Features
- Search weather by city name
- Current temperature, feels-like, humidity, wind speed and condition
- 5-day forecast cards
- Celsius/Fahrenheit toggle
- Recent searches and favourite cities concept
- Graceful error handling for invalid cities

## Tech stack
React, JavaScript, OpenWeather API concepts, CSS, fetch API

## Architecture
Search input -> fetch to weather API -> response mapping in weather.js -> React state -> current-weather and forecast components. API keys are kept in environment variables, never committed.

## Setup
1. Clone the repository.
2. Get a free OpenWeather API key and add it as an environment variable in your local setup.
3. Run the starter mapping logic: node weather.js
4. For the full app, create a Vite React project and copy the logic into src/.

## Future scope
- Geolocation-based local weather
- Hourly charts and severe-weather alerts
- Offline cache of last searched city
