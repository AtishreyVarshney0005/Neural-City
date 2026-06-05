export const cityContext = {
  city: 'Delhi',
  country: 'India',
  type: 'Capital City'
};

export const cityList = [
  { city: 'Delhi', state: 'Delhi', temp: '28°C Sunny', aqi: 280 },
  { city: 'Mumbai', state: 'Maharashtra', temp: '31°C Partly Cloudy', aqi: 95 },
  { city: 'Bengaluru', state: 'Karnataka', temp: '26°C Clear', aqi: 75 },
  { city: 'Hyderabad', state: 'Telangana', temp: '29°C Haze', aqi: 65 },
  { city: 'Chennai', state: 'Tamil Nadu', temp: '31°C Humid', aqi: 60 }
];

export const mainCards = [
  {
    title: 'Overall Rank',
    value: '2',
    subtitle: 'out of 111 Cities',
    detail: '+3 positions vs last month'
  },
  {
    title: 'Overall Score',
    value: '62.4',
    subtitle: '/ 100',
    detail: '+5.6 vs last month'
  },
  {
    title: 'Current AQI',
    value: '280',
    subtitle: 'Very Poor',
    detail: 'CPCB current index'
  },
  {
    title: 'Population',
    value: '1.67 Cr',
    subtitle: 'Census 2011',
    detail: ''
  },
  {
    title: 'Area',
    value: '1,483 km²',
    subtitle: 'Urban Agglomeration',
    detail: ''
  }
];

export const airQualityOverview = [
  { pollutant: 'PM2.5', value: '186', unit: 'µg/m³', status: 'Very Poor', type: 'poor' },
  { pollutant: 'PM10', value: '298', unit: 'µg/m³', status: 'Very Poor', type: 'poor' },
  { pollutant: 'O₃', value: '24', unit: 'µg/m³', status: 'Good', type: 'good' },
  { pollutant: 'NO₂', value: '48', unit: 'µg/m³', status: 'Moderate', type: 'moderate' },
  { pollutant: 'SO₂', value: '12', unit: 'µg/m³', status: 'Good', type: 'good' },
  { pollutant: 'CO', value: '0.7', unit: 'mg/m³', status: 'Good', type: 'good' }
];

export const compareCities = [
  { city: 'Delhi', current: 280, lastMonth: 237, change: '+18%', trend: 'up' },
  { city: 'Mumbai', current: 95, lastMonth: 110, change: '-14%', trend: 'down' },
  { city: 'Bengaluru', current: 75, lastMonth: 82, change: '-9%', trend: 'down' },
  { city: 'Hyderabad', current: 65, lastMonth: 70, change: '-7%', trend: 'down' },
  { city: 'Chennai', current: 60, lastMonth: 66, change: '-9%', trend: 'down' }
];

export const aqiComparison = [
  { city: 'Delhi', value: 280 },
  { city: 'Mumbai', value: 95 },
  { city: 'Bengaluru', value: 75 },
  { city: 'Hyderabad', value: 65 },
  { city: 'Chennai', value: 60 }
];

export const datasetInfo = {
  dataset: 'CPCB - Air Quality Index',
  source: 'Central Pollution Control Board',
  frequency: 'Hourly',
  coverage: 'Major Indian Cities'
};

export const insights = [
  'Delhi’s current AQI is 280, which is in the “Very Poor” category.',
  'AQI has increased by 18% compared to last month.',
  'PM2.5 is the major pollutant contributing to poor air quality.',
  'Compared to last year, AQI has improved by 6%.'
];
