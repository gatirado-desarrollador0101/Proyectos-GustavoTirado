document.addEventListener('DOMContentLoaded', () => {
    const bookList = document.getElementById('book-list');
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');
    const clearCartButton = document.getElementById('clear-cart');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const books = [
        { id: 1, title: 'Cien Años de Soledad', author: 'Gabriel García Márquez', price: 15.99, image: 'https://via.placeholder.com/150/FFC300/000000?Text=Libro1' },
        { id: 2, title: 'El Señor de los Anillos', author: 'J.R.R. Tolkien', price: 22.50, image: 'https://via.placeholder.com/150/DAF7A6/000000?Text=Libro2' },
        { id: 3, title: '1984', author: 'George Orwell', price: 12.00, image: 'https://via.placeholder.com/150/FF5733/000000?Text=Libro3' },
        { id: 4, title: 'Un Mundo Feliz', author: 'Aldous Huxley', price: 14.25, image: 'https://via.placeholder.com/150/C70039/000000?Text=Libro4' }
    ];

    function renderBooks() {
        bookList.innerHTML = '';
        books.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <img src="${book.image}" alt="${book.title}">
                <h3>${book.title}</h3>
                <p>Autor: ${book.author}</p>
                <p>Precio: $${book.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" data-id="${book.id}">Agregar al Carrito</button>
            `;
            bookList.appendChild(bookCard);
        });
    }

    function renderCart() {
        cartItemsElement.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <span>${item.title}</span>
                    <span>$${item.price.toFixed(2)}</span>
                </div>
            `;
            cartItemsElement.appendChild(cartItem);
            total += item.price;
        });

        cartTotalElement.textContent = total.toFixed(2);
        cartCountElement.textContent = cart.length;
    }

    function addToCart(bookId) {
        const book = books.find(b => b.id === bookId);
        if (book) {
            cart.push(book);
            updateCart();
        }
    }

    function clearCart() {
        cart = [];
        updateCart();
    }

    function updateCart() {
        renderCart();
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    bookList.addEventListener('click', e => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const bookId = parseInt(e.target.getAttribute('data-id'));
            addToCart(bookId);
        }
    });

    clearCartButton.addEventListener('click', clearCart);

    // Initial render
    renderBooks();
    renderCart();
});