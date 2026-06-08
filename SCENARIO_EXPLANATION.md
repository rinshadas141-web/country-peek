# Scenario Explanation Guide - Video Script

## Question
"Your `useCountry` custom hook contains a `useEffect` that depends on the `code` parameter from the URL. Explain step by step what happens when a user navigates from `/country/IND` → `/country/BRA`"

## Detailed Explanation (Script for Video)

### Step 1: User Initiates Navigation
**What happens**: A user is currently viewing the India detail page at `/country/IND`. They click on a link, button, or navigate directly to `/country/BRA` (Brazil).

**Code Reference**: This happens in CountryPage component where URL params are being watched.

---

### Step 2: React Router Updates the URL Parameter
**What happens**: React Router detects the URL change in the browser address bar from `IND` to `BRA`. The routing system captures this change.

**Code Reference**:
```javascript
// In CountryPage.jsx
const { code } = useParams(); // This will now be "BRA" instead of "IND"
```

**Visual**: Point to the URL bar changing from `/country/IND` to `/country/BRA`

---

### Step 3: useParams Hook Captures New Value
**What happens**: The `useParams()` hook in the CountryPage component immediately provides the new parameter value. It detects that the `code` value has changed from `"IND"` to `"BRA"`.

**Code Reference**:
```javascript
// When URL changes to /country/BRA
const { code } = useParams(); 
// code is now "BRA" (was "IND" before)
```

**Key Point**: `useParams()` is reactive - it updates immediately when the URL changes.

---

### Step 4: Component Receives New Code Value
**What happens**: The CountryPage component re-renders because the URL changed. The new `code` value (`"BRA"`) is passed to the `useCountry` hook as a parameter.

**Code Reference**:
```javascript
// In CountryPage.jsx
const { code } = useParams(); // code = "BRA"
const { country, loading, error } = useCountry(code); // Pass new code to hook
```

---

### Step 5: useEffect Dependency Array Triggers
**What happens**: The `useCountry` hook has a `useEffect` with `[code]` in the dependency array. React detects that `code` has changed from `"IND"` to `"BRA"`, so it runs the effect again.

**Code Reference**:
```javascript
// In useCountry.js
useEffect(() => {
  // This effect runs when 'code' changes
  
  if (!code) {
    setCountry(null);
    setError('');
    return;
  }
  
  const fetchCountry = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(
        `https://restcountries.com/v3.1/alpha/${code}` // Now uses "BRA"
      );
      // ...fetch logic...
    }
  };
  
  fetchCountry();
}, [code]); // <-- This dependency array is KEY!
```

**Why This Matters**: The dependency array `[code]` tells React "re-run this effect whenever `code` changes". This is crucial for our scenario - without it, the effect would only run once when the component mounts.

---

### Step 6: API Request for Brazil Data
**What happens**: Inside the useEffect, a fetch request is initiated to the RestCountries API with the new country code.

**Code Reference**:
```javascript
const response = await fetch(
  `https://restcountries.com/v3.1/alpha/${code}` 
  // URL is now: https://restcountries.com/v3.1/alpha/BRA
);

if (!response.ok) {
  throw new Error('Country not found');
}

const data = await response.json();
setCountry(data[0]); // Brazil's data is stored
```

**What's Happening**: 
- `loading` state is set to `true` (shows loading message to user)
- API request to `https://restcountries.com/v3.1/alpha/BRA` is made
- The API returns Brazil's data in JSON format
- `country` state is updated with Brazil's object
- `loading` state is set to `false` (loading message disappears)

---

### Step 7: Component Re-renders with New Data
**What happens**: React detects that the `country` state has changed (from India's data to Brazil's data). The component automatically re-renders, and the UI updates to display Brazil's information.

**Code Reference**:
```javascript
// In CountryPage.jsx component - during render
<h1 className="country-common-name">{country.name?.common}</h1>
{/* Now displays "Brazil" instead of "India" */}

<p className="detail-value">{country.population?.toLocaleString()}</p>
{/* Now displays "213,421,037" instead of "1,417,492,000" */}

<img src={country.flags?.svg} alt="..." />
{/* Now displays Brazil's flag instead of India's flag */}
```

---

### Step 8: User Sees Brazil's Detail Page
**What happens**: The UI is now updated with all of Brazil's information. The page displays:
- Brazil's flag
- Country name: "Brazil"
- Official name: "Federative Republic of Brazil"
- Population: 213,421,037
- Region: Americas
- Subregion: South America
- Capital: Brasília
- Languages: Portuguese
- Currencies: Brazilian real (INR)
- Border countries: ARG, BOL, COL, GUF, GUY, PRY, PER, SUR, URY, VEN

---

## Key Concepts to Emphasize

### 1. **React Router's Dynamic Parameters**
React Router makes the URL parameter accessible through `useParams()`, and it's **reactive** - meaning when the URL changes, the component knows about it immediately.

### 2. **Custom Hook with useEffect**
The `useCountry` hook wraps the fetch logic in a `useEffect`. This hook is designed to run its fetch logic whenever the `code` parameter changes.

### 3. **Dependency Array is Critical**
The `[code]` dependency array in the useEffect is the KEY mechanism that makes this work:
- **Without it**: The effect would only run once when the component mounts. Changing the URL wouldn't trigger a new fetch.
- **With it**: Every time `code` changes, the effect runs again, fetching fresh data.

### 4. **State Updates Trigger Re-renders**
When `country` state is updated with Brazil's data, React automatically re-renders the component with the new data. This is React's core principle - UI is a function of state.

### 5. **Async Data Fetching Pattern**
This demonstrates the standard React pattern for fetching data:
1. Set loading state to true
2. Make the fetch request
3. Update state with the response
4. Set loading state to false
5. Handle errors appropriately

---

## Comparison: Why This Works vs. Why It Would Fail

### ✅ This Works (Current Implementation)
```javascript
useEffect(() => {
  // Fetch code-specific data
  fetchCountry(code);
}, [code]); // <-- Dependency included

// When code changes from IND → BRA:
// 1. Effect runs again automatically
// 2. New fetch request is made with BRA
// 3. Component re-renders with new data
```

### ❌ This Would NOT Work (Without Dependency)
```javascript
useEffect(() => {
  // Fetch code-specific data
  fetchCountry(code);
}, []); // <-- Empty dependency array

// When code changes from IND → BRA:
// 1. Effect does NOT run again
// 2. No new fetch request is made
// 3. Component displays old India data even though URL says BRA
// 4. This is a BUG!
```

---

## Summary

When navigating from `/country/IND` to `/country/BRA`:

1. URL changes → React Router provides new parameter value
2. `useParams()` returns `code: "BRA"`
3. `useCountry(code)` is called with new code
4. `useEffect` sees `code` in dependency array has changed
5. `useEffect` runs → fetches Brazil data from API
6. `country` state updates with Brazil's data
7. Component re-renders with new data
8. User sees Brazil's detail page

**The Magic**: The dependency array `[code]` in the useEffect is what makes this automatic. Without it, changing the URL wouldn't trigger a new fetch, and the page would display stale data.

This demonstrates the React principle: **UI state should always reflect the URL state when using React Router.**
