let search = document.querySelector('#search');
let cardContainer = document.querySelector('.cardContainer');
let undertwenty = document.querySelector('.undertwenty');
let underthirty = document.querySelector('.underthirty');
let underfifty = document.querySelector('.underfifty');

const latestMobiles = [
  {
    name: "Samsung Galaxy S24 Ultra",
    image: "https://m.media-amazon.com/images/I/71Nwtop9jtL.jpg",
    price: "₹1,29,999",
  },
  {
    name: "iPhone 15 Pro Max",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHCKYTgZZku7yY2rrUYFIamMvd_hOwG434XA&s",
    price: "₹1,59,900",
  },
  {
    name: "OnePlus 12",
    image: "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/p/g/i/12-cph2573-oneplus-original-imahyzy8wvsewgxx.jpeg?q=90&crop=false",
    price: "₹64,999",
  },
  {
    name: "Xiaomi 14 Ultra",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpIYWbu99zlMgGIUFOk2eXR1dZs-1QegwhOA&s",
    price: "₹74,999",
  },
  {
    name: "Google Pixel 8 Pro",
    image: "https://www.designinfo.in/wp-content/uploads/2023/10/Google-Pixel-8-Pro-Black-1.webp",
    price: "₹1,06,999",
  },
  {
    name: "OnePlus 13",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD7I_PasrWBGGHJqJPezX_2QRVzgs7WhhP9A&s",
    price: "₹69,999",
  },
  {
    name: "Xiaomi 15 Ultra",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbxs-VPldo15AUEQOTdugZS_yaHzqYFFl7fA&s",
    price: "₹109,999",
  },
  {
    name: "Google Pixel 8 Pro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYTq2E8s7kyh20jHPt5-Eddfnznyrovgk18Q&s",
    price: "₹1,10,999",
  },
  {
    name: "Realme GT 6T",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6CMSyiteL9et0lMs4ntBrKFML4j5wiZpTwg&s",
    price: "₹30,999",
  },
  {
    name: "iQOO Neo 9 Pro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7QkQsacVjwiV4jc2hMt4rvQNfXs7iSbhQ4g&s",
    price: "₹35,999",
  },
  {
    name: "Vivo X100 Pro",
    image: "https://m.media-amazon.com/images/I/51ysKWZZ7JL.jpg",
    price: "₹89,999",
  },
  {
    name: "Oppo Find X7 Ultra",
    image: "data:image/jpeg;base64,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",
    price: "₹94,999",
  },
  {
    name: "Nothing Phone 2a",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsHR-P-FlMPSh3Unk6lC1Bgzjjcx4bUBBwzA&s",
    price: "₹23,999",
  },
  {
    name: "Motorola Edge 50 Ultra",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNdih03CF1tHENIeWWiG9bbA6GS-2wc4sI0w&s",
    price: "₹54,999",
  },
  {
    name: "Asus ROG Phone 9 Pro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpAkumsqFEB9LQqhwKW4sVdJBI3yIxDwOsdw&s",
    price: "₹94,999",
  },
  {
    name: "Poco F7",
    image: "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/y/i/6/-original-imahdpu7wqfgfryp.jpeg?q=90&crop=false",
    price: "₹39,999",
  },
  {
    name: "Samsung Galaxy Z Flip 7",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS39tVz6wXb5SmV3Z5Etne0hm1cNEnnfbNTUA&s",
    price: "₹99,999",
  },
  {
    name: "IQOO Z10",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtfuFzzjzRo0hbYED47JFo18TVMiL1JabOjw&s",
    price: "₹22,000",
  },
  {
    name: "CMF Phone 2 pro",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_ptaMJmLlIgI_jIunkMwNm3bT-KuL9hPvrQ&s",
    price: "₹18,000",
  },
  {
    name: "IQOO Neo 10R",
    image: "https://m.media-amazon.com/images/I/61wL8Qbo0HL._UF1000,1000_QL80_.jpg",
    price: "₹25,000",
  },
  {
    name: "Samsung m34 5g",
    image: "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/p/i/g/galaxy-m34-5g-without-charger-sm-m346b-samsung-original-imagrhrhbuja8grh.jpeg?q=90&crop=false",
    price: "₹12,999",
  },
  {
    name: "Motorola g86 power",
    image: "https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g86-power.jpg",
    price: "₹18,000",
  },
  {
    name: "Infinix note 40 Pro",
    image: "https://rukminim2.flixcart.com/image/704/844/xif0q/mobile/b/p/0/-original-imahfsy3hwrqavwf.jpeg?q=90&crop=false",
    price: "₹21,999",
  },
  {
    name: "Vivo x200 fe",
    image: "https://m.media-amazon.com/images/I/71QkSIVns8L._UF894,1000_QL80_.jpg",
    price: "₹59,999",
  },
  {
    name: "Lava strom play 5g",
    image: "https://www.lavamobiles.com/_next/image?url=https%3A%2F%2Fhotfixapi.lavamobiles.com%2Fstorage%2Fmedia%2Fcommunity%2Fimage%2Fstorm-play-listing-1750746236.webp&w=640&q=75",
    price: "₹9,999",
  }
];

function priceToNumber(priceStr) {
    return Number(priceStr.replace(/[₹,]/g, ""));
}

function renderMobi(arr){
    cardContainer.innerHTML = '';

    if(arr.length === 0){
    cardContainer.innerHTML = `<p style="color:red; font-size: 18px;">No result found</p>`;
    return;
    }

    arr.map(obj=>{
    let {name, image, price} = obj;

    let divElem = document.createElement('div');
    divElem.className = 'card';
    divElem.innerHTML = `
        <div>
            <img src=${image} alt="${name}">
            <div class="name">${name}</div>
            <div class="price">${price}</div>
            <div class="buy">Buy</div>
        </div>
`;
cardContainer.append(divElem)
})
}
renderMobi(latestMobiles);


function handleSearch(e){
    let searchInput = e.target.value;
    let filtered = latestMobiles.filter(obj=>{
        return obj.name.toLowerCase().includes(searchInput.toLowerCase()) 
        || obj.price.includes(searchInput); 
    })

    renderMobi(filtered);
}

search.addEventListener("input", handleSearch);

undertwenty.addEventListener('click', ()=>{

  let filtered = latestMobiles.filter(m => priceToNumber(m.price) <= 20000);
  renderMobi(filtered);

})

underthirty.addEventListener('click', ()=>{

  let filtered= latestMobiles.filter(m=>priceToNumber(m.price) <= 30000);
   renderMobi(filtered);

})

underfifty.addEventListener('click', ()=>{

  let filtered = latestMobiles.filter(m=> priceToNumber(m.price) <=50000)
  renderMobi(filtered);

})


