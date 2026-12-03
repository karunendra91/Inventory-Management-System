
// Backend API URL
const API_URL = "/api/products";

// HTML Elements
const productForm = document.getElementById("productForm");
const productTableBody = document.getElementById("productTableBody");

const productId = document.getElementById("productId");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const priceInput = document.getElementById("price");
const quantityInput = document.getElementById("quantity");

const addProductBtn = document.getElementById("addProductBtn");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");
const searchInput = document.getElementById("searchInput");


// Load all products when website opens
document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
});


// GET ALL PRODUCTS
async function loadProducts() {

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        displayProducts(products);
        updateDashboard(products);

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load products. Check your backend.");
    }
}


// DISPLAY PRODUCTS IN TABLE
function displayProducts(products) {

    productTableBody.innerHTML = "";

    if (products.length === 0) {
        productTableBody.innerHTML = `
            <tr>
                <td colspan="6">No products found</td>
            </tr>
        `;
        return;
    }

    products.forEach(product => {

        const row = document.createElement("tr");

        const values = [
            product.id,
            product.name,
            product.description || "",
            product.price,
            product.quantity
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editProduct(product.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteProduct(product.id));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        productTableBody.appendChild(row);
    });
}


// UPDATE DASHBOARD CARDS
function updateDashboard(products) {

    const totalProducts = products.length;

    const totalStock = products.reduce(
        (total, product) => total + Number(product.quantity || 0),
        0
    );

    document.getElementById("totalProducts").textContent = totalProducts;

    document.getElementById("totalStock").textContent = totalStock;
}


// SHOW ADD PRODUCT FORM
addProductBtn.addEventListener("click", () => {

    productForm.classList.add("show");

    productForm.reset();

    productId.value = "";

    saveBtn.textContent = "Save Product";
});


// ADD / UPDATE PRODUCT
productForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const product = {
        name: nameInput.value.trim(),
        description: descriptionInput.value.trim(),
        price: Number(priceInput.value),
        quantity: Number(quantityInput.value)
    };

    if (
        !product.name ||
        !Number.isFinite(product.price) ||
        product.price <= 0 ||
        !Number.isInteger(product.quantity) ||
        product.quantity < 0
    ) {
        alert("Enter valid product details.");
        return;
    }

    try {

        let response;

        // UPDATE PRODUCT
        if (productId.value) {

            response = await fetch(`${API_URL}/${productId.value}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

        }

        // ADD PRODUCT
        else {

            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });

        }

        if (!response.ok) {
            throw new Error("Product operation failed");
        }

        alert(
            productId.value
                ? "Product updated successfully!"
                : "Product added successfully!"
        );

        productForm.reset();
        productId.value = "";
        productForm.classList.remove("show");

        loadProducts();

    } catch (error) {

        console.error("Error:", error);
        alert("Something went wrong while saving the product.");

    }

});


// GET PRODUCT BY ID AND FILL EDIT FORM
async function editProduct(id) {

    try {

        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();

        productId.value = product.id;
        nameInput.value = product.name;
        descriptionInput.value = product.description || "";
        priceInput.value = product.price;
        quantityInput.value = product.quantity;

        productForm.classList.add("show");

        saveBtn.textContent = "Update Product";

        productForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } catch (error) {

        console.error("Error:", error);
        alert("Unable to find product.");

    }

}


// DELETE PRODUCT
async function deleteProduct(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete product");
        }

        alert("Product deleted successfully!");

        loadProducts();

    } catch (error) {

        console.error("Error:", error);
        alert("Unable to delete product.");

    }

}


// CANCEL FORM
cancelBtn.addEventListener("click", () => {

    productForm.reset();

    productId.value = "";

    productForm.classList.remove("show");

    saveBtn.textContent = "Save Product";

});


// SEARCH PRODUCTS
searchInput.addEventListener("input", async () => {

    const searchValue = searchInput.value.toLowerCase().trim();

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        const products = await response.json();

        const filteredProducts = products.filter(product =>

            String(product.id).includes(searchValue) ||
            product.name.toLowerCase().includes(searchValue) ||
            (product.description || "").toLowerCase().includes(searchValue)

        );

        displayProducts(filteredProducts);

    } catch (error) {

        console.error("Search error:", error);

    }

});
