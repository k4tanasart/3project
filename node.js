// consts
const quantityEl = document.querySelector(".productcheckout__quantity--number");
const quantityPlus = document.querySelector(".plus--quantity");
const quantityMinus = document.querySelector(".minus--quantity");
const productsEl = document.querySelector(".Products--value");
const productSinglePrice = Number(document.querySelector(".productcheckout__single--price").textContent);
const subtotalEl = document.querySelector(".Subtotal--value");
const vatEl = document.querySelector(".VAT--value");
const totalEl = document.querySelector(".Total--value");
const deleteIcon = document.querySelector(".productcheckout__delete-icon");
const wholeProductCard = document.querySelector(".productcheckout__pic--info");
const productDeliveryValue = document.querySelector(".Delivery--value").textContent;
const productFinishingValue = document.querySelector(".Finishing--value").textContent;
const headerButtonProducts = document.querySelector(".button-products");
const headerButtonGeneral = document.querySelector(".page-header__navigation-button.button-general-information");
const generalInformationMegamenu = document.querySelector(".general-information-megamenu")
const headerButtonFaq = document.querySelector(".page-header__navigation-button.button-faq");
const productsMegaMenu = document.querySelector(".products-megamenu");
const productsMegaMenuClothingButton = document.querySelector(".button-clothing");
const productsMegaMenuWaterBottlesButton = document.querySelector(".button-water-bottles");
const productsMegaMenuGlassesButton = document.querySelector(".button-glasses");
const productsMegaMenuStickersButton = document.querySelector('.button-stickers');
const productsMegaMenuAccessoriesButton = document.querySelector(".button-accessories");
const productsMegaMenuAppreciationButton = document.querySelector(".button-appreciation");
const productsMegaMenuBoxesButton = document.querySelector('.button-boxes');
const burgerMegaMenuButtonMobile = document.querySelector(".button-burger--mob");
const searchMegaMenuButtonMobile = document.querySelector('.button-search--mob');
const listMegaMenuButtonMobile = document.querySelector('.button-list--mob');
const cartMegaMenuButtonMobile = document.querySelector('.button-cart--mob');
const burgerMegaMenuMobile = document.querySelector(".burger-megamenu--mob");
const headerLogo = document.querySelector('.page-header__logo');
const closeMegaMenuButtonMobile = document.querySelector(".button-close--mob");
const allHeaderButtonsMobile = document.querySelectorAll(".page-header-buttons--mob");
const mediaQueryPhone = window.matchMedia("(max-width: 768px)");
const burgerMegaMenuClothingMenu = document.querySelector(".burger-megamenu__clothing-menu--mob")
const burgerMegaMenuClothingRow = document.querySelector(".burger-megamenu__product-row--mob.row-clothing")
const searchMegaMenuMobile = document.querySelector(".search-megamenu--mob")
const closeSearchMegaMenuMobile = document.querySelector(".search-megamenu__close-megamenu-button--mob")


// consts
function ChangeScreenWidth(event) {
    if (event.matches) {
        allHeaderButtonsMobile.forEach(item => {
            item.classList.remove("hidden")
        }) 
        productsMegaMenu.classList.add("hidden")
        headerButtonProducts.classList.remove("button-clicked")
    }
    else
        allHeaderButtonsMobile.forEach(item => {
            item.classList.add("hidden")
            closeMegaMenuButtonMobile.classList.add("hidden")
            burgerMegaMenuMobile.classList.add("hidden")
            productsMegaMenu.classList.add("hidden")
            headerButtonProducts.classList.remove("button-clicked")
            searchMegaMenuMobile.classList.add("hidden")
        })
}
ChangeScreenWidth(mediaQueryPhone)
mediaQueryPhone.addEventListener('change', ChangeScreenWidth);

console.log(allHeaderButtonsMobile)

let ProductsPrice = Number(productsEl.textContent);

let ProductQuantity = Number(quantityEl.value);


// prices, quantity, checkout
function setprices() {
    quantityEl.value = ProductQuantity;
    let productsElementSum = ((ProductQuantity * productSinglePrice).toFixed(2));
    productsEl.textContent = productsElementSum + "€";
    let subtotalElementSum = (Number(productsElementSum) + 
    Number(productFinishingValue) +
    Number(productDeliveryValue)).toFixed(2);
    subtotalEl.textContent = subtotalElementSum + "€";
    let vatElementSum = (Number(subtotalElementSum) * 0.19).toFixed(2);
    vatEl.textContent = vatElementSum + "€";
    totalEl.textContent = (Number(subtotalElementSum) + Number(vatElementSum)).toFixed(2) + "€";
    document.querySelector(".productcheckout__single--price").textContent = productSinglePrice + "€";
    document.querySelector(".Delivery--value").textContent = productDeliveryValue + "€";
    document.querySelector(".Finishing--value").textContent = productFinishingValue + "€"
}
setprices()
    

quantityEl.addEventListener("input", ()=>{
    ProductQuantity = Number(quantityEl.value)
    setprices()
})

quantityPlus.addEventListener("click", function() {
    ProductQuantity += 1;
    if(ProductQuantity > 99 )
        ProductQuantity = 99;
    setprices()
})

quantityMinus.addEventListener("click", function(){
    ProductQuantity -= 1;
    if(ProductQuantity < 0 )
        ProductQuantity = 0;
    setprices()
} )

if (deleteIcon){
    deleteIcon.addEventListener("click", ()=>{
        wholeProductCard.outerHTML = "";
        ProductQuantity = 0;
        setprices()
    })
}

// prices, quantity, checkout
// button header transformation 

if(headerButtonProducts && productsMegaMenu){
    headerButtonProducts.addEventListener("click", ()=>{
        headerButtonProducts.classList.toggle("button-clicked");
        productsMegaMenu.classList.toggle("hidden");
        if(headerButtonGeneral.classList.contains("button-clicked"))
            headerButtonGeneral.classList.remove("button-clicked")
        if(headerButtonFaq.classList.contains("button-clicked"))
            headerButtonFaq.classList.remove("button-clicked")
        if(!generalInformationMegamenu.classList.contains("hidden"))
            generalInformationMegamenu.classList.add("hidden")
        
    })
}


function closeButtonMegamenuProducts (){
    productsMegaMenu.classList.add("hidden");
    headerButtonProducts.classList.remove("button-clicked")
}

document.addEventListener("click", (event)=>{
    console.log(event)
    if (!productsMegaMenu.contains(event.target) && !headerButtonProducts.contains(event.target) && !productsMegaMenu.classList.contains("hidden") )                  
        closeButtonMegamenuProducts()              
})    

document.addEventListener("keydown", (event)=>{
    if (event.key === "Escape" && !productsMegaMenu.classList.contains("hidden") )                   
        closeButtonMegamenuProducts()           
})  




if(headerButtonGeneral){
    headerButtonGeneral.addEventListener("click", ()    =>{
        headerButtonGeneral.classList.toggle("button-clicked");
        generalInformationMegamenu.classList.toggle("hidden")
        if(headerButtonProducts.classList.contains("button-clicked"))
            headerButtonProducts.classList.remove("button-clicked");
            productsMegaMenu.classList.add("hidden")
        if(headerButtonFaq.classList.contains("button-clicked"))
            headerButtonFaq.classList.remove("button-clicked")
    })
}
document.addEventListener("click", (event)=>{
    if(!headerButtonGeneral.contains(event.target) && headerButtonGeneral.classList.contains("button-clicked")){
        headerButtonGeneral.classList.remove("button-clicked")
        generalInformationMegamenu.classList.add("hidden")}

})
document.addEventListener("keydown", (event)=>{
    if (event.key === "Escape" && headerButtonGeneral.classList.contains("button-clicked"))
        headerButtonGeneral.classList.remove("button-clicked")
        generalInformationMegamenu.classList.add("hidden")
})


// button header transformation 
// inside megamenu buttons 

if(productsMegaMenuClothingButton){
    productsMegaMenuClothingButton.addEventListener("click", ()=>{
        productsMegaMenuClothingButton.classList.add("button-clicked");
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuWaterBottlesButton){
    productsMegaMenuWaterBottlesButton.addEventListener("click", ()=>{
        productsMegaMenuWaterBottlesButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuGlassesButton){
    productsMegaMenuGlassesButton.addEventListener("click", ()=>{
        productsMegaMenuGlassesButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuStickersButton){
    productsMegaMenuStickersButton.addEventListener("click", ()=>{
        productsMegaMenuStickersButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuAccessoriesButton){
    productsMegaMenuAccessoriesButton.addEventListener("click", ()=>{
        productsMegaMenuAccessoriesButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuAppreciationButton){
    productsMegaMenuAppreciationButton.addEventListener("click", ()=>{
        productsMegaMenuAppreciationButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuBoxesButton.classList.contains("button-clicked"))
            productsMegaMenuBoxesButton.classList.remove("button-clicked")
    })
}
if(productsMegaMenuBoxesButton){
    productsMegaMenuBoxesButton.addEventListener("click", ()=>{
        productsMegaMenuBoxesButton.classList.add("button-clicked");
        if(productsMegaMenuClothingButton.classList.contains("button-clicked"))
            productsMegaMenuClothingButton.classList.remove("button-clicked")
        if(productsMegaMenuWaterBottlesButton.classList.contains("button-clicked"))
            productsMegaMenuWaterBottlesButton.classList.remove("button-clicked")
        if(productsMegaMenuGlassesButton.classList.contains("button-clicked"))
            productsMegaMenuGlassesButton.classList.remove("button-clicked")
        if(productsMegaMenuStickersButton.classList.contains("button-clicked"))
            productsMegaMenuStickersButton.classList.remove("button-clicked")
        if(productsMegaMenuAccessoriesButton.classList.contains("button-clicked"))
            productsMegaMenuAccessoriesButton.classList.remove("button-clicked")
        if(productsMegaMenuAppreciationButton.classList.contains("button-clicked"))
            productsMegaMenuAppreciationButton.classList.remove("button-clicked")
    })
}

// inside megamenu buttons

if(burgerMegaMenuButtonMobile){
    burgerMegaMenuButtonMobile.addEventListener("click", ()=>{
        burgerMegaMenuMobile.classList.remove("hidden");
        headerLogo.classList.add("logo-left");
        closeMegaMenuButtonMobile.classList.remove("hidden");
        allHeaderButtonsMobile.forEach(item => {
            item.classList.add("hidden")
        })
    })
}

if(closeMegaMenuButtonMobile){
    closeMegaMenuButtonMobile.addEventListener("click", ()=>{
        burgerMegaMenuMobile.classList.add("hidden");
        headerLogo.classList.remove("logo-left");
        closeMegaMenuButtonMobile.classList.add("hidden");
        allHeaderButtonsMobile.forEach(item => {
            item.classList.remove("hidden")
        })
    })
}

if(burgerMegaMenuClothingRow){
    burgerMegaMenuClothingRow.addEventListener("click", ()=>{
        burgerMegaMenuClothingMenu.classList.toggle("hidden");
        burgerMegaMenuClothingRow.classList.toggle("row-opened");
    })
}

if(searchMegaMenuButtonMobile){
    searchMegaMenuButtonMobile.addEventListener("click", ()=>{
        searchMegaMenuMobile.classList.remove("hidden");
        
    })
}

if(closeSearchMegaMenuMobile){
    closeSearchMegaMenuMobile.addEventListener("click", ()=>{
        searchMegaMenuMobile.classList.add("hidden");
    })
}