document.addEventListener('DOMContentLoaded', () => {


    async function fetchCategories(){
        try {
            const category = await fetch('https://fakestoreapi.com/products/categories');
            const categoryData = await category.json();
            console.log(categoryData);
            const categoryContainer = document.getElementById('categories-list');

            categoryData.forEach(cat => {
                const categoryDiv = document.createElement('div');
                categoryDiv.className = 'category-item';
                const categoryLink = document.createElement('a');
                categoryLink.href = '#';
                categoryLink.className = 'category-link';
                categoryLink.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
                categoryDiv.appendChild(categoryLink);
                categoryContainer.appendChild(categoryDiv);
            })
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    }


    fetchCategories();


});