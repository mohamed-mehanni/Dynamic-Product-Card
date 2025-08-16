let addProductBtn = document.getElementById('addProductBtn');

let productsContainer = document.getElementById('productsContainer');


addProductBtn.addEventListener('click', () => {

    let name = document.getElementById('productName').value.trim();
    let description = document.getElementById('productDescription').value.trim();
    let imageUrl = document.getElementById('productImg').value.trim();

    /**check all fields not empty with alert message */
    if (!name || !description || !imageUrl) {
        alert("please fill all fields");
        return;
    };

    /**creat div & card */
    let card = document.createElement('div');
    card.classList.add('card');

    /**creat img  */
    let img = document.createElement('img');
    img.src = imageUrl;
    img.alt = name;

    /**img error show text */

    img.onerror = () => {
        img.onerror = null;
        img.src = 'img/error.jpg';

    };

    /**creat product title */

    let productNameElement = document.createElement('h3');
    productNameElement.textContent = name;


    /**creat product description */
    let productDescElem = document.createElement('p');
    productDescElem.textContent = description;

    /**creat delete-btn for the crad */

    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add('delete-btn');

    /**action for the delete button */
    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this product?")) {
            card.remove();
        }
    });



    /**collect card details  */

    card.appendChild(img);
    card.appendChild(productNameElement);
    card.appendChild(productDescElem);
    card.appendChild(deleteBtn);

    /**add card to the main page */
    productsContainer.appendChild(card);


    /**Empyting the card  for the new product */

    document.getElementById('productName').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productImg').value = '';


});