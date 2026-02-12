export const renderProducts = (products) => {
    const ul = document.querySelector('#products-list');
    ul.innerHTML = "";
    const productCount = document.querySelector('#product-count')
    productCount.textContent = products.length

    products.forEach((product) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        const h3 = document.createElement('h3');
        const p = document.createElement('p');

        li.dataset.productId = product.id;

        img.src = product.thumbnail;
        img.alt = product.title;
        h3.textContent = product.title;
        p.textContent = product.price;

        li.append(img, h3, p);
        ul.append(li);
    })
};


export const renderProductDetails = (product) => {
    const section = document.querySelector('#product-details');
    section.classList.remove('hidden');

    const h2 = document.querySelector('#product-title');
    const img = document.querySelector(`#product-thumbnail`)
    const pPrice = document.querySelector('#product-price');
    const pDes = document.querySelector('#product-description');
    const pRating = document.querySelector(`#product-rating`);

    h2.textContent = product.title;
    img.src = product.thumbnail;
    img.alt = product.title;
    pPrice.textContent = product.price;
    pDes.textContent = product.description;
    pRating.textContent = product.rating;
};


