import './style.css';
import { london } from './logic.js';
import { displayInfo } from './manipulate-dom.js';

document.querySelector('#input-address').addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const userInputedAddress = formData.get('address');
    console.log(userInputedAddress);
})
