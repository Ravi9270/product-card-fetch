let main = document.querySelector("main")

async function loadproducts(){
   let res = await fetch("https://dummyjson.com/products");
   let data = await res.json();
   console.log(data.products)

   data.products.forEach(function(product){
    let card = ` <div class="w-[32%]  shrik-0 flex-nowrap rounded-lg bg-white  p-4 overflow-hidden">
        <img src="${product.thumbnail}" alt="landscript">
        <h2 class="font-semibold text-xl">${product.title}</h2>
        <p class="text-gray-600">category : ${product.category}</p>
        <h6 class="text-purple-700 font-semibold text-xl">price : ${product.price}</h6>
        <button class="bg-purple-600 cursor-pointer px-4 py-2 rounded-lg text-white mt-2">buy now</button>
    </div>`;
    
    main.innerHTML += card;

   })
};
loadproducts();


