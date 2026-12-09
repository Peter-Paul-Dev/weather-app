const infoContainer = document.querySelector('.info');
const weatherInfoContainer = document.querySelector('.weather-info');

function clearInfoContainer() {
  infoContainer.textContent = '';
}

async function displayWeatherInfo(getWeatherPromise) {
  const searchResult = await getWeatherPromise;
  const currentConditions = searchResult.currentConditions;
  console.log(currentConditions);

  const address = document.createElement('ul');
  address.textContent = searchResult.resolvedAddress;

  const conditions = document.createElement('li');
  conditions.classList.add('conditions');

  const conditionsText = document.createElement('p');
  conditionsText.textContent = `Conditions: ${currentConditions.conditions}`;

  const conditionsIcon = document.createElement('img');
  conditionsIcon.classList.add('weather-icon');
  await displayConditionsIcon(currentConditions.icon, conditionsIcon);

  const temperature = document.createElement('li');
  temperature.textContent = `Temperature: ${currentConditions.temp}`;

  const feelsLike = document.createElement('li');
  feelsLike.textContent = `Feels like: ${currentConditions.feelslike}`;

  conditions.append(conditionsText, conditionsIcon);
  address.append(conditions, temperature, feelsLike);
  weatherInfoContainer.append(address);
  infoContainer.append(weatherInfoContainer);
}

async function displayConditionsIcon(para1, para2) {
  const svgIcon = await import(`./assets/svg/second-set-color/${para1}.svg`);
  para2.src = svgIcon.default;
}

function clearWeatherInfo() {
  weatherInfoContainer.textContent = '';
}

function createRadioButtons() {
  const buttonsContainer = document.createElement('div');
  buttonsContainer.id = 'temp-radio-buttons';

  const celsiusButton = document.createElement('input');
  celsiusButton.type = 'radio';
  celsiusButton.name = 'temp-unit';
  celsiusButton.value = 'metric';
  celsiusButton.id = 'metric';
  celsiusButton.checked = true;

  const celsiusLabel = document.createElement('label');
  celsiusLabel.htmlFor = 'metric';
  celsiusLabel.textContent = '°C';

  const fahrenheitButton = document.createElement('input');
  fahrenheitButton.type = 'radio';
  fahrenheitButton.name = 'temp-unit';
  fahrenheitButton.value = 'us';
  fahrenheitButton.id = 'us';

  const fahrenheitLabel = document.createElement('label');
  fahrenheitLabel.htmlFor = 'us';
  fahrenheitLabel.textContent = '°F';

  buttonsContainer.append(
    celsiusButton,
    celsiusLabel,
    fahrenheitButton,
    fahrenheitLabel,
  );

  infoContainer.append(buttonsContainer);
}

export {
  clearInfoContainer,
  displayWeatherInfo,
  clearWeatherInfo,
  createRadioButtons,
};
