const infoContainer = document.querySelector('.info');

export async function displayInfo(getWeatherPromise) {
  const searchResult = await getWeatherPromise;
  const currentConditions = searchResult.currentConditions;
  console.log(currentConditions);

  infoContainer.textContent = '';

  const buttonsContainer = document.createElement('div');
  buttonsContainer.id = 'temp-radio-buttons';

  const celsiusButton = document.createElement('input');
  celsiusButton.type = 'radio';
  celsiusButton.name = 'temp-unit';
  celsiusButton.value = 'celsius';
  celsiusButton.id = 'celsius';
  celsiusButton.checked = true;

  const celsiusLabel = document.createElement('label');
  celsiusLabel.htmlFor = 'celsius';
  celsiusLabel.textContent = '°C';

  const fahrenheitButton = document.createElement('input');
  fahrenheitButton.type = 'radio';
  fahrenheitButton.name = 'temp-unit';
  fahrenheitButton.value = 'fahrenheit';
  fahrenheitButton.id = 'fahrenheit';

  const fahrenheitLabel = document.createElement('label');
  fahrenheitLabel.htmlFor = 'fahrenheit';
  fahrenheitLabel.textContent = '°F';

  const address = document.createElement('ul');
  address.textContent = searchResult.resolvedAddress;

  const temperature = document.createElement('li');
  temperature.textContent = `Temperature: ${currentConditions.temp}`;

  const feelsLike = document.createElement('li');
  feelsLike.textContent = `Feels like: ${currentConditions.feelslike}`;

  buttonsContainer.append(
    celsiusButton,
    celsiusLabel,
    fahrenheitButton,
    fahrenheitLabel,
  );
  address.append(temperature, feelsLike);
  infoContainer.append(buttonsContainer, address);
}
