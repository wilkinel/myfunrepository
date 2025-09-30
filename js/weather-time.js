// map stuff
document.querySelectorAll('input[name="city"]').forEach(radio => {
    radio.addEventListener("change", updateCityInfo);
});

function updateCityInfo() {
    const selectedCity = document.querySelector('input[name="city"]:checked').id.replace('city-', '');
    updateMap(selectedCity);
    fetchWeatherAndTime(selectedCity);
}

function updateMap(city) {
    const mapImages = {
        city1: "images/map-city1.jpg",
        city2: "images/map-city2.jpg",
        city3: "images/map-city3.jpg"
    };

    const mapLinks = {
        city1: "https://www.google.com/maps/d/u/0/edit?mid=1hibPf5KJ9eKHahOsLEV6uo7TDGJaZVI&usp=sharing",
        city2: "https://www.google.com/maps/d/u/0/edit?mid=1VKqEk4Zq83W4pIjR9e7zctiGGQ7jNRI&usp=sharing",
        city3: "https://www.google.com/maps/d/u/0/edit?mid=10NJHeORSvYJ4Q4lnJypdVmhv5s_wqzY&usp=sharing"
    };

    const addresses = {
        city1: "1234 9th Ave St Nampa, ID", //location 1
        city2: "4321 S White St Wake Forest, NC", //location 2
        city3: "567 NW Monroe Ave Corvallis, OR" //location 3
    };

    document.getElementById("map-image").src = mapImages[city];
    document.getElementById("map-image").alt = `Map of ${addresses[city]}`;
    document.getElementById("map-link").href = mapLinks[city];
    document.getElementById("map-address").innerText = addresses[city];
}

// weather stuff

const weatherApiUrls = { //the api for each zone
    city1: "https://api.open-meteo.com/v1/forecast?latitude=43.5742&longitude=-116.5607&current=temperature_2m,weather_code&timezone=America/Boise", //nampa
    city2: "https://api.open-meteo.com/v1/forecast?latitude=35.9799&longitude=-78.5097&current=temperature_2m,weather_code&timezone=America/New_York", //wake forest
    city3: "https://api.open-meteo.com/v1/forecast?latitude=44.5646&longitude=-123.2620&current=temperature_2m,weather_code&timezone=America/Los_Angeles" //corvallis
};

// business hours for each city - they are all the same
const businessHours = {
    city1: { // Nampa, ID
        weekday: { open: 10, close: 21 }, // 10am-9pm
        saturday: { open: 11, close: 22 }, // 11am-10pm
        sunday: { open: 11, close: 22 } // 11am-10pm
    },
    city2: { // Wake Forest, NC
        weekday: { open: 10, close: 21 }, // 10am-9pm
        saturday: { open: 11, close: 22 }, // 11am-10pm
        sunday: { open: 11, close: 22 } // 11am-10pm
    },
    city3: { // Corvallis, OR
        weekday: { open: 10, close: 21 }, // 10am-9pm
        saturday: { open: 11, close: 22 }, // 11am-10pm
        sunday: { open: 11, close: 22 } // 11am-10pm
    }
};

//weather and time stuff
function fetchWeatherAndTime(city) {
    const apiUrl = weatherApiUrls[city];
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const current = data.current;
            // convert celsius to fahrenheit
            const tempF = Math.round((current.temperature_2m * 9/5) + 32);
            const weatherCode = current.weather_code;
            const timeZone = data.timezone;

            // local time
            const now = new Date();
            const localTimeStr = now.toLocaleTimeString('en-US', {
                hour: '2-digit', minute: '2-digit', hour12: true, timeZone: timeZone
            });
            const localHour = parseInt(now.toLocaleTimeString('en-US', {
                hour: '2-digit', hour12: false, timeZone: timeZone
            }));

            document.getElementById("temperature").innerText = `${tempF}°F`;
            showImage("weather-icon", weatherCode, localTimeStr);
            updatePatioStatus(tempF, weatherCode);

            // bistro open/closed 
            updateBistroStatus(city, localHour, timeZone);
        });
}

// patio open/closed logic
function updatePatioStatus(temp, weatherCode) {
    const patioElement = document.getElementById("patio-status");
    if (temp < 55 || temp > 95 || weatherCode >= 55) {
        patioElement.textContent = "⛔ Patio is CLOSED!";
        patioElement.style.color = "red";
    } else {
        patioElement.textContent = "🌞 Patio is OPEN!";
        patioElement.style.color = "green";
    }
}

// bistro open/closed logic
function updateBistroStatus(city, hour, timeZone) {
    const statusDiv = document.getElementById("bistro-status");
    const now = new Date();
    const weekday = now.toLocaleDateString('en-US', { weekday: 'long', timeZone: timeZone });
    let hours;
    if (weekday === "Saturday") {
        hours = businessHours[city].saturday;
    } else if (weekday === "Sunday") {
        hours = businessHours[city].sunday;
    } else {
        hours = businessHours[city].weekday;
    }
    if (!statusDiv) {
        const patioDiv = document.getElementById("patio-status");
        const newDiv = document.createElement("div");
        newDiv.id = "bistro-status";
        patioDiv.parentNode.insertBefore(newDiv, patioDiv.nextSibling);
    }
    const bistroDiv = document.getElementById("bistro-status");
    if (!hours) {
        bistroDiv.textContent = "Bistro is CLOSED today!";
        bistroDiv.style.color = "red";
        return;
    }
    if (hour >= hours.open && hour < hours.close) {
        bistroDiv.textContent = "Bistro is OPEN!";
        bistroDiv.style.color = "green";
    } else {
        bistroDiv.textContent = "Bistro is CLOSED!";
        bistroDiv.style.color = "red";
    }
}

// weather icon logic (day/night)
function showImage(elementId, weatherCode, localTimeStr) {
    // determine if it's day or night
    const [time, ampm] = localTimeStr.split(' ');
    let [hour, minute] = time.split(':').map(Number);
    if (ampm === "PM" && hour !== 12) hour += 12;
    if (ampm === "AM" && hour === 12) hour = 0;
    const isDayTime = hour >= 6 && hour < 20;

    // api weather codes to icons
    let iconName = "unknown";
    if ([0, 1].includes(weatherCode)) iconName = "clear";
    else if ([2, 3].includes(weatherCode)) iconName = "partly-cloudy";
    else if (weatherCode >= 45 && weatherCode <= 48) iconName = "fog";
    else if (weatherCode >= 51 && weatherCode <= 67) iconName = "drizzle";
    else if (weatherCode >= 71 && weatherCode <= 77) iconName = "snow";
    else if (weatherCode >= 80 && weatherCode <= 82) iconName = "rain";
    else if (weatherCode >= 95 && weatherCode <= 99) iconName = "thunderstorm";
    else iconName = "cloudy";

    const iconFile = `images/${iconName}-${isDayTime ? "day" : "night"}.svg`;
    document.getElementById(elementId).src = iconFile;
    document.getElementById(elementId).alt = iconName + (isDayTime ? " (day)" : " (night)");
}

// page load show default city info and weather
document.addEventListener("DOMContentLoaded", function() {
    updateCityInfo();
});