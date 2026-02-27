import axios from "axios"

const API_KEY = "60e2811783cce7d9340bcf7a26d6e90f"
const BASE_URL = "https://api.openweathermap.org/data/2.5"

export const getCurrentWeather = async (city) => {
  const response = await axios.get(
    `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`
  )
  return response.data
}

// Using 5-day forecast as historical representation
export const getHistoricalWeather = async (city) => {
  const response = await axios.get(
    `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`
  )
  return response.data
}