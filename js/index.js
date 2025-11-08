import { createScanner } from "./functions/createScanner.js";
import { stopScanner } from "./functions/stopScanner.js";
import { scanBarcode } from "./functions/scanBarcode.js";
import { getProduct } from "./functions/getProduct.js";


let currentStream = null;

const startBtn = document.querySelector('#start');
startBtn.addEventListener('click', async () => {
    currentStream = await createScanner();
    scanBarcode(currentStream);
})

const stopButton = document.querySelector('#stop');
stopButton.addEventListener('click', async () => {
    if(currentStream){
        await stopScanner(currentStream);
    }
    currentStream = null;
})

const form = document.querySelector('#searchForm');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const info = Object.fromEntries(formData.entries());
    getProduct(false, info.searchField);
})