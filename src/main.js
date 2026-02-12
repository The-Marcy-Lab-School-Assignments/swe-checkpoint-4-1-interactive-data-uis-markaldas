import { getProducts, getProductById, searchProducts } from "./fetch-helpers";
import { renderProducts, renderProductDetails } from "./dom-helpers";

getProducts().then((product) => {
    if (product === null) {
        const p = document.querySelector('#error-message');
        p.textContent = product.error;
    } else {
        renderProducts(product.data);
    }
});

const ul = document.querySelector('#products-list');

ul.addEventListener('click', (event) => {
    const clickLi = event.target.closest('li');
    getProductById(clickLi.dataset.productId).then((product) => {
        if (product === null) {
            const p = document.querySelector('#error-message');
            p.textContent = product.error;
        } else {
            renderProductDetails(product.data)
        }
    })
})

const search = document.querySelector('#search-form');

search.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = search.elements.query.value;

    const res = await searchProducts(message);
    if (res === null) {
        const p = document.querySelector('#error-message');
        p.textContent = res.error;
    } else {
        renderProducts(res.data);
    }

    search.reset();

})
