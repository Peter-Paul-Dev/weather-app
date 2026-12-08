import './style.css';
import { getSearchResult } from './logic.js';
import {
  clearInfoContainer,
  displayWeatherInfo,
  createRadioButtons,
} from './manipulate-dom.js';

document
  .querySelector('#input-address')
  .addEventListener('submit', async (e) => {
    e.preventDefault();
    clearInfoContainer();

    const formData = new FormData(e.target);
    const matchedLocation = await getSearchResult(formData);

    await displayWeatherInfo(matchedLocation);
    createRadioButtons();
  });

document.querySelector('.info').addEventListener('change', (e) => {
  console.log(e);
});
