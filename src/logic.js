export async function getWeather(loc) {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${loc}?unitGroup=metric&include=current`,
  );

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const locData = await response.json();

  console.log(locData);
  return locData;
}

export async function getSearchResult(obj) {
  const searchResult = await getWeather(obj.get('address')).catch(
    console.error,
  );
  return searchResult;
}
