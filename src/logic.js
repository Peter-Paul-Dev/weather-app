export async function getWeather(loc, unit = 'metric') {
  const response = await fetch(
    `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${loc}?unitGroup=${unit}&include=current`,
  );

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const locData = await response.json();

  console.log(locData);
  return locData;
}

export async function getSearchResult(obj, unit = 'metric') {
  const searchResult = await getWeather(obj.get('address'), unit).catch(
    console.error,
  );
  return searchResult;
}
