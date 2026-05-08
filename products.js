document.addEventListener('DOMContentLoaded', () => {


    async function fetchProducts(category = "") {

        try {

            let products;

            if (category === "" || category === "All Categories") {
                products = await fetch('https://fakestoreapi.com/products');
            }
            else {
                products = await fetch(`https://fakestoreapi.com/products/category/${category.toLowerCase()}`);
            }





            const productsData = await products.json();

            console.log(productsData)

            const productsContainer = document.getElementById('products-container');

            productsContainer.innerHTML = '';


            productsData.forEach(product => {



                const productCard = document.createElement('div');
                productCard.className = 'product-card';

                const productImg = document.createElement('div');
                const img = document.createElement('img');
                img.src = product.image;
                img.alt = product.title;
                productImg.className = 'product-image';
                productImg.appendChild(img);
                productCard.appendChild(productImg);

                const productInfo = document.createElement('div');
                productInfo.className = 'product-info';

                const productCategory = document.createElement('span');
                productCategory.className = 'product-category';
                productCategory.textContent = product.category.toUpperCase();
                productInfo.appendChild(productCategory);
                const productTitle = document.createElement('h3');
                productTitle.className = 'product-title';
                productTitle.textContent = product.title;
                productInfo.appendChild(productTitle);

                const productRating = document.createElement('div');
                productRating.className = 'product-rating';
                const stars = document.createElement('span');
                stars.className = 'stars';
                stars.textContent = `★ ${product.rating.rate}`;

                const reviews = document.createElement('span');
                reviews.className = 'reviews';
                reviews.textContent = `(${product.rating.count} Reviews)`;
                productRating.appendChild(stars);
                productRating.appendChild(reviews);
                productInfo.appendChild(productRating);

                const productDescription = document.createElement('p');
                productDescription.className = 'product-description';
                productDescription.textContent = product.description;
                productInfo.appendChild(productDescription);

                const productFooter = document.createElement('div');
                productFooter.className = 'product-footer';
                const productPrice = document.createElement('span');
                productPrice.className = 'product-price';
                productPrice.textContent = `$${product.price}`;
                const addToCartBtn = document.createElement('button');
                addToCartBtn.className = 'add-to-cart-btn';
                addToCartBtn.textContent = 'Add to Cart';
                productFooter.appendChild(productPrice);
                productFooter.appendChild(addToCartBtn);
                productInfo.appendChild(productFooter);


                productCard.appendChild(productInfo);

                productsContainer.appendChild(productCard);

            });

        }
        catch (error) {
            console.error('Error fetching products:', error);
        }


    }


    const categoryList = document.getElementById('categories-list');

    categoryList.addEventListener('click', (e) => {
        e.preventDefault();

        const clickItem = e.target.closest('.category-item');
        console.log(clickItem)

        if (clickItem) {
            const categories = document.querySelectorAll('.category-item');

            categories.forEach(cat => cat.classList.remove('active'));
            clickItem.classList.add('active');

            console.log(clickItem.innerText.toLowerCase());

            fetchProducts(clickItem.innerText);
        }

    })

    fetchProducts();


});