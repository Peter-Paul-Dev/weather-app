const url =
  "https://weather.visualcrossing.com/" +
  "VisualCrossingWebServices/rest/services/timeline/" +
  "London,UK?unitGroup=metric&include=current";

async function getWeather(loc) {
  const response = await fetch(loc);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();

  console.log(data.address);
  console.log(data.currentConditions);
}

getWeather(url).catch(console.error);

export { url };
