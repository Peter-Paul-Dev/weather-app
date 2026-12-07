const london =
  "https://weather.visualcrossing.com/" +
  "VisualCrossingWebServices/rest/services/timeline/" +
  "London,UK?unitGroup=metric&include=current";

export async function getWeather(loc) {
  const response = await fetch(loc);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const locData = await response.json();

  console.log(locData);
  return locData;
}

export { london };
