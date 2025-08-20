import { createContext , useContext , useState} from "react";
import {getWeather , getWeatherForloc} from "../API"

const WeatherContext = createContext(null);

export const useWeather = ()=>{
    return useContext(WeatherContext)
}

export const WeatherProvider = (props) =>{
    const [data , setData] = useState(null)
    const [search, setSearchcity] = useState(null);

    const fetchData = async ()=>{
     const response = await getWeather(search);
        setData(response)
     
    }
    const fetchCurrentLoc = () =>{
        navigator.geolocation.getCurrentPosition((position) =>{
            getWeatherForloc(position.coords.latitude,
                position.coords.longitude  
            ).then( data => setData(data))
        })
    }
    return (
        < WeatherContext.Provider value ={{search , data, setSearchcity,fetchData , fetchCurrentLoc}} >
        {props.children}    
         </ WeatherContext.Provider>
    )
}