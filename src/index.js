import './style.css';
import { getWeather } from './logic.js';

document.querySelector('#input-address').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const userInputedAddress = formData.get('address');
    getWeather(userInputedAddress).catch(console.error);
})
