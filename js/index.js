import { createScanner } from "../js/functions/createScanner.js"
import { stopScanner } from "../js/functions/stopScanner.js";
import { scanBarcode } from "../js/functions/scanBarcode.js";
import { getProduct } from "../js/functions/getProduct.js";
import { createRangeListeners } from "./listeners/createRangeListeners.js";
import { setupNutriments } from "./functions/setupNutriments.js";


window.addEventListener("load", () => {
    createRangeListeners();
    setupNutriments();
})

let currentStream = null;

const startBtn = document.querySelector('#start');
if(startBtn){
    startBtn.addEventListener('click', async () => {
        currentStream = await createScanner();
        scanBarcode(currentStream);
    });
}

const stopButton = document.querySelector('#stop');
if(stopButton){
    stopButton.addEventListener('click', async () => {
        if(currentStream){
            await stopScanner(currentStream);
        }
        currentStream = null;
    });
}

const form = document.querySelector('#searchForm');
if(form){
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);
        const info = Object.fromEntries(formData.entries());
        getProduct(false, info.searchField);
    });
}