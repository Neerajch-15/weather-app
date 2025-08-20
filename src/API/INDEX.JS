const baseUrl = "https://api.weatherapi.com/v1/current.json?key=53f587c1e2f64183ac2120826251708";

export const getWeather = async (city) =>{
const response = await fetch(`${baseUrl}&q=${city}&aqi=yes`)
return  await response.json();
}

export const getWeatherForloc = async(lat, lan) =>{
const response = await fetch(`${baseUrl}&q=${lat}, ${lan} &aqi=yes`)
return  await response.json();
}

