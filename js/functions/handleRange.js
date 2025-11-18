import { setupNutriments } from "./setupNutriments.js";

export function handleRange(microNutrient, value){
    localStorage.setItem(microNutrient, JSON.stringify(value));

    setupNutriments();
}