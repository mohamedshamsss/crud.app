var productNameInput = document.getElementById("productName")
var productImageInput = document.getElementById("productImage")
var productPriceInput = document.getElementById("productPrice")
var productCategoryInput = document.getElementById("productCategory")
var productSaleInput = document.getElementById("productSale")
var productDescriptionInput = document.getElementById("productDescription")
var searchInput = document.getElementById("searchInput")
var porductList =[] ;
var currenInex = -1
if(localStorage.getItem("productss")){
   porductList = JSON.parse(localStorage.getItem("productss")) 
   displayPorduct()
}

function addPorduct(){
    var product = {
        name :productNameInput.value,
        Iamge : productImageInput.files[0].name,
        prise : productPriceInput.value,
        Category : productCategoryInput.value,
        sale :productSaleInput.checked,
        Description : productDescriptionInput.value
    }
    porductList.push(product)
    localStorage.setItem("productss",     JSON.stringify(porductList))
    displayPorduct()
    console.log(porductList);
    
}
function displayPorduct(){
    var temp =""
    for(var i=0;i<porductList.length;i++){
temp= temp +` <tr>
            <td>`+i+`</td>
            <td><img src="img/`+porductList[i].Iamge+`" alt="" class="col-2"></td>
            <td>`+porductList[i].name+`</td>
            <td>`+porductList[i].prise+`</td>
            <td>`+porductList[i].Category+`</td>
            <td>`+porductList[i].sale+`</td>
            <td>`+porductList[i].Description+`</td>
            <td><button onclick="upDatePorduct(`+i+`)" class="btn btn-outline-warning">Update</button></td>
            <td><button onclick="deletePorduct(`+i+`)" class="btn btn-outline-danger">Delete</button></td>
         
        </tr>`
    }
    document.getElementById("mydata").innerHTML=temp
}
function deletePorduct(x){
    porductList.splice(x,1)
     localStorage.setItem("productss",     JSON.stringify(porductList))
     displayPorduct()
}
function clearForm(){
    productNameInput.value=""
    productImageInput.value=""
    productPriceInput.value=""
    productCategoryInput.value="tv"
    productSaleInput.checked=false
    productDescriptionInput.value=""
}


function search(){
    var searchVal = searchInput.value.toLowerCase()
     var temp =""
    for(var i = 0; i< porductList.length; i++){
        if(porductList[i].name.toLowerCase().includes(searchVal) == true || porductList[i].Category.toLowerCase().includes(searchVal)){
temp= temp +` <tr>
            <td>`+i+`</td>
            <td><img src="img/`+porductList[i].Iamge+`" alt="" class="col-2"></td>
            <td>`+porductList[i].name.toLowerCase().replace(searchVal ,"<span class='text-danger'>"+searchVal+"</span>")+`</td>
            <td>`+porductList[i].prise+`</td>
            <td>`+porductList[i].Category.toLowerCase().replace(searchVal ,"<span class='text-danger'>"+searchVal+"</span>")+`</td>
            <td>`+porductList[i].sale+`</td>
            <td>`+porductList[i].Description+`</td>
            <td><button   class="btn btn-outline-warning">Update</button></td>
            <td><button onclick="deletePorduct(`+i+`)" class="btn btn-outline-danger">Delete</button></td>
         
        </tr>`

        }
    }
     document.getElementById("mydata").innerHTML=temp


}
function upDatePorduct(index) {
currenInex = index
     productNameInput.value = porductList[index].name
    // productImageInput.value = porductList[1].Iamge
    productPriceInput.value = porductList[index].prise
    productCategoryInput.value = porductList[index].Category
    productSaleInput.checked = porductList[index].sale
    productDescriptionInput.value = porductList[index].Description
document.getElementById("addpro").style.display = "none"
document.getElementById("addedit").style.display = "inline-block"

    // addPorduct()
}
function addEdit(){
porductList[currenInex].name = productNameInput.value
porductList[currenInex].prise =  productPriceInput.value
porductList[currenInex].Category = productCategoryInput.value
porductList[currenInex].sale =  productSaleInput.checked
porductList[currenInex].Description = productDescriptionInput.value
   displayPorduct()
    localStorage.setItem("productss",     JSON.stringify(porductList))
    clearForm()
document.getElementById("addpro").style.display = "inline-block"
document.getElementById("addedit").style.display = "none"

}