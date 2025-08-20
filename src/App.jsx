import React from 'react'
import { useEffect } from 'react'
import './App.css'
import  Card from'./Components/Card' 
import  Input from'./Components/Input' 
import  Button from'./Components/Button' 
import { useWeather } from './Context/Weather'

function App() {
  const weather = useWeather()
   
  useEffect(() =>{
    weather.fetchCurrentLoc()
  },[])
  return (
    <div classsName="app">
      <h1 id='heading'>Weather</h1>  
      <Input/>
      <Button onClick={weather.fetchData} value="Search"/>
      <Card/>
      <Button value ="Refresh"/>
    </div>
  )
}

export default App
