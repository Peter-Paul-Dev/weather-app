const url =
  "https://weather.visualcrossing.com/" +
  "VisualCrossingWebServices/rest/services/timeline/" +
  "London,UK?unitGroup=metric&include=current";

async function getWeather() {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();

  console.log(data.currentConditions);
}

getWeather().catch(console.error);

export { url };
