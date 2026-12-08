const infoContainer = document.querySelector('.info');

function clearInfoContainer() {
  infoContainer.textContent = '';
}

async function displayWeatherInfo(getWeatherPromise) {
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

function createRadioButtons() {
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

  buttonsContainer.append(
    celsiusButton,
    celsiusLabel,
    fahrenheitButton,
    fahrenheitLabel,
  );

  infoContainer.append(buttonsContainer);
}

export { clearInfoContainer, displayWeatherInfo, createRadioButtons };
