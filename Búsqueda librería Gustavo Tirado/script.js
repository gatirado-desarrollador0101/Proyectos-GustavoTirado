document.addEventListener('DOMContentLoaded', () => {
    const books = [
        { title: 'Cien Años de Soledad', author: 'Gabriel García Márquez', price: '$25', image: 'https://via.placeholder.com/150/FFC300/000000?Text=Libro1' },
        { title: 'El Señor de los Anillos', author: 'J.R.R. Tolkien', price: '$35', image: 'https://via.placeholder.com/150/C70039/FFFFFF?Text=Libro2' },
        { title: '1984', author: 'George Orwell', price: '$20', image: 'https://via.placeholder.com/150/900C3F/FFFFFF?Text=Libro3' },
        { title: 'Un Mundo Feliz', author: 'Aldous Huxley', price: '$22', image: 'https://via.placeholder.com/150/581845/FFFFFF?Text=Libro4' },
        { title: 'Don Quijote de la Mancha', author: 'Miguel de Cervantes', price: '$30', image: 'https://via.placeholder.com/150/2C3E50/FFFFFF?Text=Libro5' },
        { title: 'La Sombra del Viento', author: 'Carlos Ruiz Zafón', price: '$28', image: 'https://via.placeholder.com/150/F39C12/000000?Text=Libro6' }
    ];

    const bookList = document.getElementById('book-list');
    const searchInput = document.getElementById('searchInput');

    function displayBooks(filteredBooks) {
        bookList.innerHTML = '';
        filteredBooks.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <img src="${book.image}" alt="Portada de ${book.title}">
                <h3>${book.title}</h3>
                <p>${book.author}</p>
                <p class="price">${book.price}</p>
            `;
            bookList.appendChild(bookCard);
        });
    }

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredBooks = books.filter(book =>
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm)
        );
        displayBooks(filteredBooks);
    });

    // Mostrar todos los libros al cargar la página
    displayBooks(books);
});