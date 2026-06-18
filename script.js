let totalCart = 0;

function addCart() {

    totalCart++;

    document.getElementById("cart-count")
    .innerText = totalCart;

}

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const filter =
    searchInput.value.toLowerCase();

    const books =
    document.querySelectorAll(".book");

    books.forEach(book => {

        const title =
        book.querySelector("h3")
        .textContent
        .toLowerCase();

        if(title.includes(filter)){
            book.style.display = "block";
        }
        else{
            book.style.display = "none";
        }

    });

});