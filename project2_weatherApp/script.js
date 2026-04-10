 const inputBox = document.querySelector(".input-box");
 const searchBtn = document.getElementById("searchBtn");
 const weatherImg = document.querySelector(".weather-image");
 const tempreture = document.querySelector(".tempreture");
 const description = document.querySelector(".description");
 const humidity = document.getElementById("humidity");
 const wind_speed = document.getElementById("wind-speed");

 const location_not_found = document.querySelector('.location-not-found');
 const weather_body = document.querySelector(".weather-body")



async function checkWeather(city){
    const api_key = "35a4f14f0586908fb2d9aa17967577e9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`

    const weather_data = await fetch(`${url}`).then(response =>
        response.json() ); // ye line api call + data fetch +JSON convert 
                            // sab ek sath kar rha hai asyncronously
                                //await code ko wait karwata hai jab tak data na aa jaaye



// in case of invalid location
        if( weather_data.cod === `404`){ // cod error values hota hai
            location_not_found.style.display = "flex";
            weather_body.style.display ='none';// agar error to weather body img nhi show hogi
            console.log('error');
            return;
        }

        location_not_found.style.display = "none";
        weather_body.style.display ='flex';



        tempreture.innerHTML = `${Math.round(weather_data.main.temp - 273.15)}°C`;
        description.innerHTML = `${(weather_data.weather[0].description)}`;
        humidity.innerHTML = `${weather_data.main.humidity}%`;
        wind_speed.innerHTML = `${(weather_data.wind.speed)}Km/H`;

        switch(weather_data.weather[0].main){
            case 'Clouds':
               weatherImg.src ="/assets/cloud.png";
               break;
            case 'Clear':
               weatherImg.src ="/assets/clear.png";
               break;
            case 'Rain':
               weatherImg.src ="/assets/rain.png";
               break;
            case 'Mist':
               weatherImg.src ="/assets/mist.png";
               break;
            case 'snow':
               weatherImg.src ="/assets/snow.png";
               break;
        }
}


 searchBtn.addEventListener('click',()=>{
    checkWeather(inputBox.value)
 })

