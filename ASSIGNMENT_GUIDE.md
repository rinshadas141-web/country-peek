# CountryPeek Part 3: Country Detail Page - Assignment Completion Guide

## ✅ Implementation Completed

### 1. Custom Hook: `useCountry`
**File**: `src/hooks/useCountry.js`

The hook successfully:
- Fetches country data from RestCountries API using the alpha endpoint: `https://restcountries.com/v3.1/alpha/{code}`
- Returns `{ country, loading, error }` state values
- Automatically re-runs when the `code` parameter changes (dependency: `[code]`)
- Handles loading and error states properly

**Key Features**:
- Resets state when code is empty
- Properly handles API responses (array format from API)
- Gracefully handles errors with user-friendly messages

### 2. CountryPage Component
**File**: `src/pages/CountryPage.jsx` & `src/pages/CountryPage.css`

Displays all required information:
- ✅ Flag image
- ✅ Country name and official name
- ✅ Population
- ✅ Region and subregion
- ✅ Capital
- ✅ Languages
- ✅ Currencies
- ✅ Border country codes

**Features**:
- Uses `useParams()` to get country code from URL
- Calls `useCountry` hook to fetch data
- Back button using `useNavigate(-1)`
- Loading states displayed while fetching
- Error states with proper messaging
- Responsive design with gradient background

### 3. Updated Routes
**File**: `src/App.jsx`

- Route changed from `/country/:name` to `/country/:code`
- Properly imports and renders CountryPage component

### 4. Updated CountryCard
**File**: `src/components/CountryCard.jsx`

- Clicking a country card navigates to `/country/{cca3}`
- Uses `useNavigate` hook for navigation
- Maintains existing UI/UX with pointer cursor

## 🎥 Video Walkthrough Instructions

Record a maximum 5-minute video showing:

### Required Content:
1. **Show Application Running**
   - Navigate to http://localhost:5174
   - Show the Home page

2. **Search for Country**
   - Type a country name (e.g., "India")
   - Show search results with country cards

3. **Click Country Card**
   - Click on a country (e.g., India)
   - Show navigation to `/country/IND`
   - URL should change in address bar

4. **Verify Detail Page Display**
   - Flag displays correctly
   - Country name shown (India)
   - Official name shown (Republic of India)
   - Population displayed: 1,417,492,000
   - Region shows: Asia
   - Subregion shows: Southern Asia
   - Capital shows: New Delhi
   - Languages shows: English, Hindi, Tamil
   - Currencies shows: Indian rupee (INR)
   - Border countries shows: BGD, BTN, MMR, CHN, NPL, PAK

5. **Test Back Button**
   - Click "← Back" button
   - Verify return to Home page

6. **Code Walkthrough**
   - Open `src/hooks/useCountry.js` in editor
   - Explain:
     - How it fetches data using the alpha endpoint
     - What values it returns (country, loading, error)
     - How the useEffect dependency `[code]` works

### Scenario Question Answer (Explain Verbally in Video):

**Question**: "Explain step by step what happens when a user navigates from `/country/IND` → `/country/BRA`"

**Answer Template**:
1. **User Clicks Navigation**: User navigates to `/country/BRA` (changing from IND to BRA)

2. **React Router Updates**: React Router updates the URL parameter in the browser address bar from `IND` to `BRA`

3. **useParams Hook**: The CountryPage component's `useParams()` detects the new `code` value and returns `{ code: "BRA" }`

4. **useEffect Dependency Change**: The `useCountry` hook receives the new `code` parameter (`BRA`). Because `code` is in the dependency array `[code]`, the useEffect runs again

5. **Fetch New Data**: 
   - useEffect sets `loading = true`
   - Makes a fetch request to `https://restcountries.com/v3.1/alpha/BRA`
   - API returns Brazil's data
   - useEffect sets `loading = false` and updates `country` state with Brazil's data

6. **Component Re-renders**: 
   - CountryPage receives new `country` object (Brazil data)
   - React re-renders the component with new data
   - UI updates to show Brazil's flag, name, population, etc.

7. **User Sees Result**: Brazil's detail page is now displayed

**Key Points to Emphasize**:
- React Router's dynamic parameters are reactive
- Custom hooks with useEffect dependencies enable automatic re-fetching
- The dependency array `[code]` is crucial - without it, the effect wouldn't re-run on URL changes
- React's state update mechanism triggers re-renders with new data

## 📝 Pull Request Instructions

1. **Navigate to PR Creation URL**:
   ```
   https://github.com/rinshadas141-web/country-peek/pull/new/part-3/country-detail
   ```

2. **Sign In to GitHub** (if not already logged in)

3. **Fill PR Details**:
   - **Title**: "Part 3: Country Detail Page with Custom Hook"
   - **Description** (optional but recommended):
   ```
   Implements the Country Detail page feature with a custom useCountry hook.
   
   ## Changes
   - Custom hook useCountry that fetches country data from RestCountries alpha endpoint
   - CountryPage component displaying detailed country information
   - Updated App.jsx with /country/:code route
   - Updated CountryCard to navigate to detail page on click
   - Responsive styling for detail page
   
   ## Features
   - Displays flag, name, official name, population, region, subregion, capital, languages, currencies, and border countries
   - Loading and error states
   - Back button to return to previous page
   ```

4. **Create Pull Request**

5. **Copy PR URL** from the address bar (will be similar to):
   ```
   https://github.com/rinshadas141-web/country-peek/pull/[number]
   ```

6. **Verify PR is Public** by opening it in an incognito/private browser window

## 📋 Submission Checklist

- [ ] Code implemented and tested locally
- [ ] Branch `part-3/country-detail` created and pushed
- [ ] Pull Request created from `part-3/country-detail` → `main`
- [ ] PR Link copied and saved
- [ ] Video recorded (max 5 minutes)
- [ ] Video shows all required features
- [ ] Video includes scenario explanation
- [ ] Video uploaded to Loom, YouTube (unlisted), or Google Drive with public access
- [ ] Video link copied

## 🔗 Submission Requirements

### 1. Pull Request Link
- URL format: `https://github.com/rinshadas141-web/country-peek/pull/[number]`
- Verified as publicly accessible

### 2. Video Link
- Platform: Loom, YouTube (unlisted), or Google Drive
- Duration: Maximum 5 minutes
- Content: Shows app demo + code walkthrough + scenario explanation
- Access: Public viewing enabled

### 3. Scenario Explanation
- Included verbally in the video
- Explains the flow from IND → BRA navigation
- Covers React Router, useParams, useEffect dependencies, and re-rendering

## 🧪 Testing Performed

✅ Search functionality works
✅ Country cards display correctly
✅ Clicking country card navigates to `/country/{cca3}`
✅ Detail page loads and displays all information
✅ Back button returns to home page
✅ Navigation between different countries works
✅ Loading states display while fetching
✅ Error handling works properly
✅ Responsive design on different screen sizes

## 📱 Browser Testing

Tested on:
- Chrome/Chromium (localhost:5174)
- Verified all features working as expected
