var productName = document.getElementById('productName');
var productPrice = document.getElementById('productPrice');
var productCategory = document.getElementById('productCategory');
var productDesc = document.getElementById('productDesc');
var productContainer = [];

// Read from Local Storage 
if(localStorage.getItem("product")){
   productContainer = JSON.parse(localStorage.getItem("product"));
   displayProduct(productContainer);
}

// Add Product
function addProduct(){
    var product = {
        name: productName.value ,
        price: productPrice.value,
        category: productCategory.value,
        desc: productDesc.value
    }
    // Sorted table
    productContainer.push(product);
    productContainer.sort(comp);
    localStorage.setItem("product", JSON.stringify(productContainer));
    displayProduct(productContainer);
    clearInputs();
}
// Display products
function displayProduct(arr){
    var info1 = "";
    var info2 = "";
    var info3 = "";
    for(var i=0 ; i<arr.length ; ++i){
        info1 += `
           <tr>
            <td>${arr[i].name}</td>
            <td>${arr[i].price}</td>
            <td>${arr[i].category}</td>
            <td>${arr[i].desc}</td>
            <td><i class="fa-solid fa-pen-to-square" onclick="readyUpdate(${i})" style="color: #080; cursor:pointer"></i></td>
            <td><i class="fa-solid fa-trash" onclick="deleteProduct(${i})" style="color: #f00; cursor:pointer"></i></td>
          </tr>
        `;

        info2 += `
           <tr>
            <td>${arr[i].name}</td>
            <td>${arr[i].price}</td>
            <td>${arr[i].category}</td>
          </tr>
        `
        info3 += `
          <tr>
            <td>${arr[i].desc}</td>
            <td><i class="fa-solid fa-pen-to-square" onclick="readyUpdate(${i})" style="color: #080; cursor:pointer"></i></td>
            <td><i class="fa-solid fa-trash" onclick="deleteProduct(${i})" style="color: #f00; cursor:pointer"></i></td>
          </tr>
        `
    }
    document.getElementById('tableBody1').innerHTML = info1; 
    document.getElementById('tableBody2').innerHTML = info2; 
    document.getElementById('tableBody3').innerHTML = info3; 
    
}

// buttons add & update
let add = document.getElementById("add");
let update = document.getElementById("update"); 

// updates
var productUpdateIndex = 0;
function readyUpdate(productIndex){
    add.classList.toggle("disabled");
    update.classList.toggle("disabled");
    productName.value = productContainer[productIndex].name;
    productPrice.value = productContainer[productIndex].price;
    productCategory.value = productContainer[productIndex].category;
    productDesc.value = productContainer[productIndex].desc;
    productUpdateIndex = productIndex;
}
function updateProduct(){
    productContainer[productUpdateIndex].name = productName.value;
    productContainer[productUpdateIndex].price = productPrice.value;
    productContainer[productUpdateIndex].category = productCategory.value;
    productContainer[productUpdateIndex].desc = productDesc.value;
    localStorage.setItem("product", JSON.stringify(productContainer));
    productContainer.sort(comp);
    displayProduct(productContainer);
    clearInputs();
    add.classList.toggle("disabled");
    update.classList.toggle("disabled");
}


// search
function searchProduct(term){
   var matchedProduct = [];
   for(var i=0 ; i<productContainer.length ; ++i){
     if(productContainer[i].name.toLowerCase().includes(term.toLowerCase())){
        matchedProduct.push(productContainer[i]); 
     }
   } 
   displayProduct(matchedProduct);
}

// delete
function deleteProduct(productIndex){
    productContainer.splice(productIndex,1);
    localStorage.setItem("product", JSON.stringify(productContainer));
    displayProduct(productContainer);
}

// clear Inputs
function clearInputs(){
    productName.value = "";
    productPrice.value = "";
    productCategory.value = "";
    productDesc.value = "";
}


// comp_sort
function comp(a, b){
    let catA = a.category.toLowerCase();
    let catB = b.category.toLowerCase();

    if(catA < catB) return -1;
    if(catA > catB) return 1;

    let nameA = a.name.toLowerCase();
    let nameB = b.name.toLowerCase();

    if(nameA < nameB) return -1;
    if(nameA > nameB) return 1;

    return a.price - b.price;
}






