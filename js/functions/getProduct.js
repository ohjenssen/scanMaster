import { createSeeMoreBtn } from "./createSeeMore.js";

export async function getProduct(isBarcode, productInfo){

    let url = `https://dk.openfoodfacts.org/api/v0/product/${productInfo}.json`;
    const missingImage = './images/No-Image-Placeholder.png';
    const resultsContainer = document.querySelector('.results');
    const loader = document.querySelector('.loader');

    try {
        resultsContainer.innerHTML = '';
        loader.style.display = 'grid';
        if(isBarcode){
            url = `https://dk.openfoodfacts.org/api/v0/product/${productInfo}.json`;
        } else {
            url = `https://dk.openfoodfacts.org/cgi/search.pl?search_terms=${productInfo}&search_simple=1&action=process&json=1`;
        }
        const response = await fetch(url);
        const product = await response.json();

        if(isBarcode){
            const card = document.createElement('div');
            card.innerHTML = `
                <div class="imgContainer">
                    <img class="productImg" src="${product.product.image_front_small_url ? product.product.image_front_small_url : missingImage}">
                </div>
                <div class="productInfo">
                    <h2>${product.product.product_name ? product.product.product_name : 'Missing title'}</h2>
                </div>
            `;

            resultsContainer.appendChild(card);
            card.classList.add('customCard');
            card.style.width = '18rem';
            
        } else if(!isBarcode){
            product.products.forEach((product) => {
                const card = document.createElement('div');
                card.innerHTML = `
                    <div class="imgContainer">
                        <img class="productImg" src="${ product.image_front_small_url ? product.image_front_small_url : missingImage}">
                    </div>
                    <div class="productInfo">
                        <h2>${product.product_name ? product.product_name : product.product_name_da}</h2>
                    </div>
                `;

                resultsContainer.appendChild(card);
                card.classList.add('customCard');
                card.style.width = '18rem';
                createSeeMoreBtn(product, card);
            })
        }
        loader.style.display = 'none';
    } catch(error) {

    }
}