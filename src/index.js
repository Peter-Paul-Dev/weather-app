import './style.css';
import { getSearchResult } from './logic.js';
import { displayInfo } from './manipulate-dom.js';

document.querySelector('#input-address').addEventListener('submit', (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  displayInfo(getSearchResult(formData));
});

document.querySelector('.info').addEventListener('change', (e) => {
  console.log(e);
});
