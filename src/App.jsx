import { useState, useEffect } from 'react'
import './App.css'
import { usePosition } from 'use-position'
import axios from 'axios'

function App() {
  const [weather, setWeather] = useState(null)
  const { latitude, longitude } = usePosition()

  const getWeatherData = async (lat, lon) => {
    const key = import.meta.env.VITE_APP_WEATHER_DATA
    const lang = navigator.language.split('-')[0]

    try {
      const { data } = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&lang=${lang}`
      )
      console.log(data)
      setWeather(data)
    } catch (err) {
      console.error(err)
      alert('Veriler alınamadı')
    }
  }

  useEffect(() => {
    if (latitude && longitude) {
      getWeatherData(latitude, longitude)
    }
  }, [latitude, longitude])

  return (
    <div className="App">
      <h2>Hava Durumu</h2>
      <h3>Enlem Koordinat: {latitude}</h3>
      <h3>Boylam Koordinat: {longitude}</h3>
      <h3>Koordinat Bölgesi: {weather?.name}</h3>
      <h3>
        Hava Sıcaklığı:{' '}
        {weather?.main ? Math.ceil(weather.main.temp - 273.15) : ''} °C
      </h3>
      <h3>Durumu: {weather?.weather?.[0]?.main}</h3>
      <h3>Özelliği: {weather?.weather?.[0]?.description}</h3>

      {/* İkon */}
      {weather?.weather?.[0]?.icon && (
        <img
          src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
        />
      )}
    </div>
  )
}

export default App
