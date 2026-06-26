function search() {

    let city = document.getElementById("city").value.trim();

    localStorage.setItem("city",city);

     const apikey = "2ca1130fa1174a3ca24170029260906";

     const url =
    `https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`;

    fetch(url)
       .then (response => response.json())
       .then(data => {
        console.log(data);
         console.log(data.location.name);
         console.log(data.current.temp_c);
         console.log(data.current.humidity);

         document.getElementById("cityname").innerText =
           data.location.name;
       document.getElementById("temp").innerText=
          "Temperature: " + data.current.temp_c + " °C";
       document.getElementById("humidity").innerText =
            "Humidity: " + data.current.humidity + " %";
       });

}
