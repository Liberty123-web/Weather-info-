document.getElementById('WeatherForm').addEventListener('submit', getWeather);

async function getWeather(event) {
    event.preventDefault();

    let fullName = document.getElementById('fullName').value.trim();
    let password = document.getElementById('password').value.trim();
    let show = document.getElementById('show');

    if (!fullName || !password) {
        alert ('Please fill in all required fields.');
        return;
    }

    if (fullName.length < 6) {
        show.innerHTML = 'Full name must be at least 6 characters long.';
        return;
    }

    if (password.length < 5 || password.length > 10) {
        show.innerHTML = 'Password must be between 5 and 10 characters long.';
        return;
    }

    let Latitude = document.getElementById('Latitude').value.trim();
    let Longitude = document.getElementById('Longitude').value.trim();

    let apikey = "1e84640a17cb7c107b2e95081f5a002e"

    let endpoint = `https://api.openweathermap.org/data/2.5/weather?lat=${Latitude}&lon=${Longitude}&appid=${apikey}&units=metric`;

    try{
        let response = await fetch (endpoint);
        let data = await response.json();

        console.log(data);

        let temp = data.main.temp;
        let name = data.name;

        document.getElementById('result').textContent = 
        `Location: ${name}, Temperature: ${temp}°C`;

    }
    catch (error) {
        document.getElementById('result').textContent = 'Error fetching weather data.';
        console.error('Error:', error); 
    }
}