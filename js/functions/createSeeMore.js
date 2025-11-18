export async function createSeeMoreBtn(product, card){
    const seeMoreBtn = document.createElement('button');
    seeMoreBtn.className = 'seeMoreBtn';
    seeMoreBtn.textContent = 'Se mer';

    const addButton = document.createElement('button');
    addButton.className = 'add-btn';
    addButton.textContent = 'Legg til';

    const productInfoDiv = card.querySelector('.productInfo');
    productInfoDiv.appendChild(seeMoreBtn);

    seeMoreBtn.addEventListener('click', () => {
        seeMoreBtn.innerHTML = `<div class="dotLoader"></div>`;
        seeMoreBtn.innerHTML = `Se mer`;

        const modalTitle = document.querySelector('#productModal .modal-title');
        const modalBody = document.querySelector('#productModal .modal-body');
        modalTitle.textContent = product.product_name;

          modalBody.innerHTML = `
          <div class="modal-info">
                <div class="modalImgContainer">
                    <img src="${product.image_front_url ? product.image_front_url : './images/No-Image-Placeholder.png'}" alt="${product.product_name}" class="modalImg">
                </div>
                <div class="nutriments">
                    <div class="nutrimentCategories">
                        <p>Kcal:</p>
                        <p>Fedt:</p>
                        <p>Kulhydrat:</p>
                        <p>Proteiner:</p>
                    </div>
                    <div class="nutrimentValues">
                        <p>${product.nutriments['energy-kcal_100g'] ? product.nutriments['energy-kcal_100g'] : "Ingen informasjon"}</p>
                        <p>${product.nutriments.fat_100g ? product.nutriments.fat_100g : "Ingen informasjon"}</p>
                        <p>${product.nutriments.carbohydrates_100g ? product.nutriments.carbohydrates_100g : "Ingen informasjon"}</p>
                        <p>${product.nutriments.proteins_100g ? product.nutriments.proteins_100g : "Ingen informasjon"}</p>
                    </div>
                </div>
            </div>
        `;
        modalBody.appendChild(addButton)

        const productModal = new bootstrap.Modal(document.getElementById('productModal'));
        productModal.show();
    });


    
}