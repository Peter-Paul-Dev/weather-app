import './style.css';
import { displayInfo } from './manipulate-dom.js';
import { getWeather } from './logic.js';

document.querySelector('#input-address').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const userInputedAddress = formData.get('address');
    getWeather(userInputedAddress);
})

getWeather("London");
