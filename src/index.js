import './style.css';
import { getWeather } from './logic.js';
import { displayInfo } from './manipulate-dom.js';

document.querySelector('#input-address').addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  async function getSearchResult() {
    const searchResult = await getWeather(formData.get('address')).catch(
      console.error,
    );
    return searchResult;
  }

  displayInfo(getSearchResult());
});

document.querySelector('.info').addEventListener('change', (e) => {
  console.log(e);
});
