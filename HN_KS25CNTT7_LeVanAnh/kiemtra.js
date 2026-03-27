const mockProduct = [
    {
        id: 1,
        name: "Laptop Dell XPS 13",
        price: 28500000,
        inventory: 12,
        status: "active"
    },
    {
        id: 2,
        name: "Chuột Logitech MX Master",
        price: 1850000,
        inventory: 12,
        status: "active"
    },
    {
        id: 3,
        name: "Bàn phím Keychron K2",
        price: 2200000,
        inventory: 7,
        status: "active"
    },
    {
        id: 4,
        name: "Áo thun Basic Uniqlo",
        price: 28500000,
        inventory: 0,
        status: "inactive"
    },
    {
        id: 5,
        name: "Cà phê rang xay 500g",
        price: 185000,
        inventory: 58,
        status: "active"
    }
];

let product = JSON.parse(localStorage.getItem("products")) || mockProduct;

let indexEdit = null;

const tbodyElement = document.querySelector("#tbody");
const emptyStateElement = document.querySelector("#emptyState");
const nameInput = document.querySelector("#iName");
const priceInput = document.querySelector("#iPrice");
const inventoryInput = document.querySelector("#iStock");
const formTitle = document.querySelector("#formTitle");
const btnSubmitElement = document.querySelector("#btnSubmit");
const searchInput = document.querySelector("#searchInput");
const sortSelect = document.querySelector("#sortSelect");

const renderListProduct = (data = product) => {
    let renderProductHtml = "";
    
    data.forEach((element, index) => {
        renderProductHtml += `
            <tr>
                <td>${index + 1}</td>
                <td class="td-name">${element.name}</td>
                <td class="td-price">${element.price} VND</td>
                <td class="center" style="font-weight: 700">${element.inventory}</td>
                <td>
                    <span class="badge ${element.status === 'active' ? 'active' : 'inactive'}">
                        ${element.status === "active" ? "Còn hàng" : "Hết hàng"}
                    </span>
                </td>
                <td>
                    <div class="td-actions">
                        <button class="btn btn-sm btn-edit" onclick="handleEdit(${index})">Sửa</button>
                        <button class="btn btn-sm btn-del" onclick="handleDelete(${index})">Xóa</button>
                    </div>
                </td>
            </tr>`;
    });

    if(renderProductHtml === "") {
        tbodyElement.innerHTML = "";
        emptyStateElement.style.display = "block";
    } else {
        tbodyElement.innerHTML = renderProductHtml;
        emptyStateElement.style.display = "none";
    }
    document.querySelector("#totalBadge").innerText = `${data.length} sản phẩm`;
};

const saveData = () => {
    localStorage.setItem("products", JSON.stringify(product));
};

const submitForm = (event) => {
    if (event) {
        event.preventDefault();
    }

    const name = nameInput.value.trim();
    const price = priceInput.value;
    const inventory = inventoryInput.value;

    if (!name) {
        alert("Tên sản phẩm không được để trống");
        return;
    }

    for (let i = 0; i < product.length; i++) {
        if (product[i].name.toLowerCase() === name.toLowerCase() && i !== indexEdit) {
            alert("Tên sản phẩm đã tồn tại.");
            return;
        }
    }

    if (price <= 0) {
        alert("Giá phải lớn hơn 0");
        return;
    }

    let statusValue = "active";
    if (inventory < 0) {
        alert("số lượng tồn phải >= 0");
        return;
    } else if(inventory === 0) {
        statusValue = "inactive";
    }

    const productData = {
        id: (indexEdit || indexEdit === 0) ? product[indexEdit].id : product.length + 1,
        name: name,
        price: price,
        inventory: inventory,
        status: statusValue
    };

    if (indexEdit || indexEdit === 0) {
        product[indexEdit] = productData;
        indexEdit = null;
        alert("Cập nhật thành công!");
    } 
    else {
        product.unshift(productData);
        alert("Thêm mới thành công!");
    }

    saveData();
    renderListProduct();
    
    nameInput.value = "";
    priceInput.value = "";
    inventoryInput.value = "";
    formTitle.innerText = "Thêm sản phẩm mới";
    btnSubmitElement.innerText = "Thêm sản phẩm";
};

const handleDelete = (index) => {
    const isConfirm = confirm(`Bạn có chắc muốn xóa không?`);
    if (isConfirm){
        product.splice(index, 1);
        saveData();
        renderListProduct();
    }
};

const handleEdit = (index) => {
    indexEdit = index;
    
    nameInput.value = product[index].name;
    priceInput.value = product[index].price;
    inventoryInput.value = product[index].inventory;

    formTitle.innerText = "Chỉnh sửa sản phẩm";
    btnSubmitElement.innerText = "Cập nhật";
};

searchInput.addEventListener("input", (event) => {
    const value = event.target.value.toUpperCase();
    const resultSearch = product.filter((element) => {
        return element.name.toUpperCase().includes(value);
    });
    renderListProduct(resultSearch);
});

sortSelect.addEventListener("change", () => {
    const type = sortSelect.value;
    if (type === "name_asc") {
        product.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });
    } 
    else if (type === "name_desc") {
        product.sort((a, b) => {
            return b.name.localeCompare(a.name);
        });
    } 
    else if (type === "price_asc") {
        product.sort((a, b) => {
            return a.price - b.price;
        });
    } 
    else if (type === "price_desc") {
        product.sort((a, b) => {
            return b.price - a.price;
        });
    }
    renderListProduct();
});

document.querySelector(".btn-secondary").onclick = () => {
    nameInput.value = "";
    priceInput.value = "";
    inventoryInput.value = "";
    indexEdit = null;
    formTitle.innerText = "Thêm sản phẩm mới";
    btnSubmitElement.innerText = "Thêm sản phẩm";
};

renderListProduct();