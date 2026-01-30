
const API_KEY = "2cf7204c61e64a919ef60744263001";


const button = document.getElementById("button");
const input = document.getElementById("locate");

const temp = document.getElementById("temp");
const cityDiv = document.getElementById("city");
const condition = document.getElementById("condition");
const timeDiv = document.getElementById("time");
const dayDiv = document.getElementById("day");
const dateDiv = document.getElementById("date");

button.addEventListener("click", async (e) => {
  e.preventDefault();   // stop form refresh

  const city = input.value.trim();
  if (city === "") {
    alert("Enter a city");
    return;
  }

  console.log("Before");


  async function fn() {
    console.log("Inside function");

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    console.log(response);

    const jsonData = await response.json();
    console.log(jsonData);

    if (!response.ok) {
      alert("City not found or API key invalid");
      return;
    }


    temp.innerText = jsonData.main.temp + " °C";
    cityDiv.innerText = jsonData.name;
    condition.innerText = jsonData.weather[0].main;

    const now = new Date();
    timeDiv.innerText = now.toLocaleTimeString();
    dayDiv.innerText = now.toLocaleDateString("en-US", { weekday: "long" });
    dateDiv.innerText = now.toLocaleDateString();

    console.log("Bottom of fn");
  }

  fn();
  console.log("After");
});
