import { handleRange } from "../functions/handleRange.js";

export function createRangeListeners(){
    const proteinRange = document.querySelector('#proteinRange');
    const carbohydratesRange = document.querySelector('#carbohydratesRange');
    const fatRange = document.querySelector('#fatRange');

    if(proteinRange){
        proteinRange.addEventListener('input', (event) => {
            handleRange('protein', proteinRange.value);
        })
    }

    if(carbohydratesRange){
        carbohydratesRange.addEventListener('input', (event) => {
            handleRange('carbohydrates', carbohydratesRange.value);
        })
    }

    if(fatRange){
        fatRange.addEventListener('input', (event) => {
            handleRange('fat', fatRange.value);
        })
    }
}