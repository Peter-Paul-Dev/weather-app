import { getWeather } from "./logic.js"

const container = document.querySelector('.container');

export async function displayInfo (para) {
    try {
        const location = await getWeather(para);

        const address = document.createElement('ul');
        address.textContent = location.address;
        container.append(address);

    } catch (error) {
        console.error("Failed to run function", error.message);
        return null;
    }
}
