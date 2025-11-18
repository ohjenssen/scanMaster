export function setupNutriments(){
    const proteins = JSON.parse(localStorage.getItem('protein'));
    const carbohydrates = JSON.parse(localStorage.getItem('carbohydrates'));
    const fat = JSON.parse(localStorage.getItem('fat'));

    if(proteins && carbohydrates && fat){
        const totalCalories = (proteins * 4) + (carbohydrates * 4) + (fat * 9);
        document.querySelector('#totalCalories').innerText = totalCalories;
    }

    const proteinRange = document.querySelector('#proteinRange');
    const carbohydratesRange = document.querySelector('#carbohydratesRange');
    const fatRange = document.querySelector('#fatRange');

    if(proteinRange && carbohydratesRange && fatRange){
        proteinRange.value = proteins;
        document.querySelector('#proteinGrams').innerText = `${proteinRange.value}`;

        carbohydratesRange.value = carbohydrates;
        document.querySelector('#carbohydratesGrams').innerText = `${carbohydratesRange.value}`;

        fatRange.value = fat;
        document.querySelector('#fatGrams').innerText = `${fatRange.value}g`;
    }
}