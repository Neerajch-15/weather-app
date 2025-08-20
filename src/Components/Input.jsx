import React from "react";
import {useWeather} from "../Context/Weather"

const Input = () =>{
    const weather = useWeather();
    console.log(weather);
    return(
     <>
        <input type="text" 
          className="input"
          placeholder="Search Here"
          value ={weather.search}
          onChange={(e) => weather.setSearchcity(e.target.value)}
        />
     </>
    )
}

export default Input;