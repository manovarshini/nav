let details=[
    {
        name:"Men rosegold chain",
        id:"1",
        image:"./chainmodel.jpg",
        quantity:0,
        price:100
    },
     {
        name:"Women chain set",
        id:"2",
        image:"./chains.jpg",
        quantity:0,
        price:250
    },
     {
        name:"Women chain",
        id:"3",
        image:"./designingchain.jpg",
        quantity:0,
        price:170
    },
     {
        name:"Diomand Bracelet",
        id:"4",
        image:"./diomand.jpg",
        quantity:0,
        price:150
    },
     {
        name:"Diomand Ring",
        id:"5",
        image:"./diomandring.jpg",
        quantity:0,
        price:220
    },
     {
        name:"Rosegold Earring",
        id:"6",
        image:"./earring.jpg",
        quantity:0,
        price:180
    },
     {
        name:"Necklace",
        id:"7",
        image:"./gold.jpg",
        quantity:0,
        price:250
    },
     {
        name:"Gold Ring",
        id:"8",
        image:"./hand.jpg",
        quantity:0,
        price:110
    },
     {
        name:"Men Trendy chain",
        id:"9",
        image:"./menchain.jpg",
        quantity:0,
        price:200
    },
     {
        name:"Ring",
        id:"10",
        image:"./ring.png",
        quantity:0,
        price:80
    },
     {
        name:"Ring",
        id:"11",
        image:"./ring2.jpg",
        quantity:0,
        price:180
    },
     {
        name:"Ring",
        id:"12",
        image:"./ring3.jpg",
        quantity:0,
        price:160
    },
     {
        name:"Rosegold Bracelet",
        id:"13",
        image:"./rosegold.jpg",
        quantity:0,
        price:130
    },
     {
        name:"Diomand Ring",
        id:"14",
        image:"./silver.png",
        quantity:0,
        price:90
    },
     {
        name:"Chain",
        id:"15",
        image:"./stonedoller.jpg",
        quantity:0,
        price:220
    },
     {
        name:"Bearl chain",
        id:"16",
        image:"./wings.jpg",
        quantity:0,
        price:160
    },
     {
        name:"Antique Necklace",
        id:"17",
        image:"./antique.jpg",
        quantity:0,
        price:140
    },
     

];

let overall= document.querySelector(".overall"),
cartBox = document.querySelector(".cart"),
cartItemsBox = document.querySelector(".cartContainer"),
tPrice = document.getElementById("totalPrice"),
cartCount = document.getElementById("cartCount");

function show() {
    cartBox.style.right = "0";
}

function hide() {
    cartBox.style.right = "-100%";
}

details.forEach((item, position)=> {
    overall.innerHTML += `
    <div>
    <img src=${item.image}>
    <h2>${item.name}</h2>
    <p>$ ${item.price}</p>
    <p onclick="addToCart(${position})"><i class="fa-solid fa-cart-shopping"></i></p>
</div>`
});

let storeProduct = [];

function addToCart(id) {
    if(storeProduct[id] == null) {
        storeProduct[id] = details[id];
        storeProduct[id].quantity +=1;
    } else if(storeProduct[id].quantity>=1){
        storeProduct[id].quantity+=1;
    }

    cartProductLoad();
};


function cartProductLoad() {
    let count = 0,
    totalCount = 0;

    cartItemsBox.innerHTML = "";

    storeProduct.forEach((item,d)=>{

        count+=item.quantity;
        totalCount += item.price * item.quantity;


        cartItemsBox.innerHTML+=
         `<div class="price">
                    <img src=${item.image}>
                    <h3><p onclick="changeqty(${d}, ${item.quantity+1})">+</p>${item.quantity}
                    <p onclick="changeqty(${d}, ${item.quantity-1})">-</p></h3>
                    <div>
                    <h3>${item.name}</h3>
                    <h4>${item.price}</h4>
                    </div>
                </div>`
    });

    tPrice.innerText=totalCount;
    cartCount.innerText = count;
}

function changeqty(key, qt){
    if(qt==0){
        delete storeProduct[key];
        storeProduct[key].quantity=0;
    }else{
       storeProduct[key].quantity=qt;
    }

    cartProductLoad();

}