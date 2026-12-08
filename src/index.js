import './style.css';
import { getSearchResult } from './logic.js';
import {
  clearInfoContainer,
  displayWeatherInfo,
  createRadioButtons,
} from './manipulate-dom.js';

const state = {
  lastUpdatedData: '',
};

document
  .querySelector('#input-address')
  .addEventListener('submit', async (e) => {
    e.preventDefault();
    clearInfoContainer();

    const formData = new FormData(e.target);
    const matchedLocation = await getSearchResult(formData);

    await displayWeatherInfo(matchedLocation);
    createRadioButtons();
    state.lastUpdatedData = formData;
  });

document.querySelector('.info').addEventListener('change', async (e) => {
  if (e.target.type === 'radio' && e.target.checked) {
    if (e.target.value == 'us') {
      const matchedLocation = await getSearchResult(
        state.lastUpdatedData,
        'us',
      );
      console.log(matchedLocation);
    } else if (e.target.value == 'metric') {
      const matchedLocation = await getSearchResult(
        state.lastUpdatedData,
        'metric',
      );
      console.log(matchedLocation);
    }
  }
});
