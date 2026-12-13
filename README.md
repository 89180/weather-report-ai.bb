# Weather Agent AI

A responsive weather assistant website with live conditions, 7-day forecast, location search, and an AI-style weather agent that turns forecast data into practical advice.

## Deploy to Vercel (ZIP Drop)
1. Extract this ZIP on your device.
2. Open https://vercel.com/new and sign in.
3. Choose **Deploy a project** / **Import** and upload the extracted project folder if the upload option is shown. Alternatively, connect a Git repository containing these files.
4. Vercel detects Vite automatically. Use `npm run build` as the build command and `dist` as the output directory.
5. Press **Deploy**.

## Run locally
- Install Node.js
- Run `npm install`
- Run `npm run dev`

## Weather data
Uses the free Open-Meteo geocoding and forecast APIs. No API key is required. The assistant's suggestions are rule-based and use the returned forecast; it is not a connected large-language-model service.
