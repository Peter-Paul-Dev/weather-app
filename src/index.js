import './style.css';
import { london } from './logic.js';
import { displayInfo } from './manipulate-dom.js';

displayInfo(london).catch(console.error);
