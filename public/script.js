const apiKey = "ac8270eaed8f96195a721dd0d41f26f7";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// const searchBox = document.querySelector(".search input");
// const searchBtn = document.querySelector(".search button");
// const weatherIcon = document.querySelector(".weather-icon");

// async function checkWeather(city) {
//   const response = await axios.post("/", {city});

//   const data = response.data;
// if(response.status == 404){

//     document.querySelector(".error").style.display ="block";
//     document.querySelector(".weather").style.display ="none";
// }else{
     
//     document.querySelector(".city").innerHTML = data.name;
//     document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
//     document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
//     document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
  
//     if (data.weather[0].main == "Clear") {
//       weatherIcon.src = "images/clear.png";
//     } else if (data.weather[0].main == "Clouds") {
//       weatherIcon.src = "images/clouds.png";
//     } else if (data.weather[0].main == "Drizzle") {
//       weatherIcon.src = "images/drizzle.png";
//     } else if (data.weather[0].main == "Mist") {
//       weatherIcon.src = "images/mist.png";
//     } else if (data.weather[0].main == "Snow") {
//       weatherIcon.src = "images/snow.png";
//     } else if (data.weather[0].main == "Rain") {
//       weatherIcon.src = "images/rain.png";
//     } else if (data.weather[0].main == "Haze") {
//       weatherIcon.src = "images/haze.png";
//     }
//     console.log(data);
//   //   CityVal.innerHTML = '';
//   document.querySelector(".weather").style.display= "block";
//   document.querySelector(".error").style.display ="none";
// }
// }


// searchBtn.addEventListener("click", () => {
//   checkWeather(searchBox.value);
// });
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  try {
    const response = await axios.post("/", { city });
    const data = response.data;

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    const condition = data.weather[0].main;
    const icons = {
      Clear: "clear.png",
      Clouds: "clouds.png",
      Drizzle: "drizzle.png",
      Mist: "mist.png",
      Snow: "snow.png",
      Rain: "rain.png",
      Haze: "haze.png",
    };

    weatherIcon.src = `images/${icons[condition] || "clear.png"}`;

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  } catch (error) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
