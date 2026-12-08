const infoContainer = document.querySelector('.info');

export async function displayInfo(getWeatherPromise) {
  const searchResult = await getWeatherPromise;

  const address = document.createElement('ul');
  address.textContent = searchResult.resolvedAddress;
  infoContainer.append(address);
}
