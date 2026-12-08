const infoContainer = document.querySelector('.info');

export async function displayInfo(getWeatherPromise) {
  const searchResult = await getWeatherPromise;
  const currentConditions = searchResult.currentConditions;
  console.log(currentConditions);

  infoContainer.textContent = '';

  const address = document.createElement('ul');
  address.textContent = searchResult.resolvedAddress;

  const temperature = document.createElement('li');
  temperature.textContent = `Temperature: ${currentConditions.temp}`;

  const feelsLike = document.createElement('li');
  feelsLike.textContent = `Feels like: ${currentConditions.feelslike}`;

  address.append(temperature, feelsLike);
  infoContainer.append(address);
}
