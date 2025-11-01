
(function () {
  const welcome = document.querySelector('.welcome');
  const app1 = document.getElementById('text-animation');

  function showTypeWriter() {
    const typewriter1 = new Typewriter(app1, {
      cursor: '',
    });

    typewriter1
        .typeString('مینی پروژه سبد خرید 🛒')
        .pauseFor(1000)
        .deleteAll()
        .typeString('طراحی شده فقط برای سایز دسکتاپ 💻')
        .pauseFor(1000)
        .start();
  }

  showTypeWriter();

  // بعد از 12 ثانیه محو شدن صفحه خوش‌آمدگویی
  setTimeout(() => {
    welcome.classList.add('hide-welcome');
  }, 12000);
})();

const Toast = Swal.mixin({
  showClass: {
    popup: `
                      animate__animated
                      animate__fadeInDown
                      animate__faster
                    `
  },
  hideClass: {
    popup: `
                      animate__animated
                      animate__fadeOutRight
                      animate__faster
                    `
  },
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  }
});
const products = [
  {
    id: 1,
    title:
        "لپ تاپ 15.6 اینچی لنوو مدل IdeaPad Slim 3 15IRH8-i7 13620H 16GB 512SSD",
    price: 32000000,
    img: "./public/images/products/image01.png",
    description:
        "این لپ‌تاپ لنوو با پردازنده‌ی قدرتمند i7 نسل ۱۳ و ۱۶ گیگابایت رم، مناسب برای کارهای روزمره و سنگین. حافظه ۵۱۲ گیگابایتی SSD عملکرد سریعی را فراهم می‌کند.",
  },
  {
    id: 2,
    title:
        "لپ تاپ 14 اینچی ایسوس مدل VivoBook R465FA - Core i5 1135G7 8GB 256SSD",
    price: 27000000,
    img: "./public/images/products/image02.png",
    description:
        "لپ‌تاپ اقتصادی ایسوس با پردازنده i5 نسل ۱۱، دارای ۸ گیگابایت رم و ۲۵۶ گیگابایت حافظه SSD، مناسب برای استفاده روزمره و سبک.",
  },
  {
    id: 3,
    title: "لپ تاپ 13.3 اینچی اپل مدل MacBook Air 2020 M1 8GB 256SSD",
    price: 55000000,
    img: "./public/images/products/image03.png",
    description:
        "مک‌بوک ایر با پردازنده M1 و ۸ گیگابایت رم، ایده‌آل برای کاربران حرفه‌ای اپل که به دنبال سرعت و عملکرد بالا در یک بدنه سبک هستند.",
  },
  {
    id: 4,
    title: "لپ تاپ 16 اینچی اچ‌پی مدل Envy x360 - Ryzen 7 5700U 16GB 512SSD",
    price: 47000000,
    img: "./public/images/products/image04.png",
    description:
        "لپ‌تاپ تبدیل‌پذیر اچ‌پی با پردازنده Ryzen 7 و ۱۶ گیگابایت رم، مناسب برای کارهای گرافیکی و مالتی‌مدیا. صفحه‌نمایش ۱۶ اینچی و کیفیت ساخت عالی.",
  },
  {
    id: 5,
    title: "لپ تاپ 15.6 اینچی دل مدل G5 15 SE - Ryzen 5 4600H 8GB 512SSD",
    price: 36000000,
    img: "./public/images/products/image05.png",
    description:
        "لپ‌تاپ گیمینگ دل با پردازنده Ryzen 5 و ۸ گیگابایت رم، مناسب برای گیمرها و کاربران حرفه‌ای که به دنبال عملکرد قوی هستند.",
  },
  {
    id: 6,
    title:
        "لپ تاپ 15.6 اینچی ایسر مدل Nitro 5 AN515-45 - Ryzen 7 5800H 16GB 1TB SSD",
    price: 54000000,
    img: "./public/images/products/image06.png",
    description:
        "یک لپ‌تاپ گیمینگ قدرتمند از ایسر با پردازنده Ryzen 7 و ۱۶ گیگابایت رم. دارای ۱ ترابایت حافظه SSD برای بازی‌های حجیم و اجرای سریع.",
  },
  {
    id: 7,
    title:
        "لپ تاپ 14 اینچی لنوو مدل ThinkPad X1 Carbon Gen 9 - Core i7 1165G7 16GB 1TB SSD",
    price: 62000000,
    img: "./public/images/products/image07.png",
    description:
        "لپ‌تاپ حرفه‌ای و باکیفیت از سری ThinkPad با پردازنده i7 و ۱۶ گیگابایت رم. مناسب برای کاربران تجاری و حرفه‌ای که به دنبال کیفیت ساخت بالا و امنیت هستند.",
  },
  {
    id: 8,
    title: "لپ تاپ 13.3 اینچی دل مدل XPS 13 - Core i7 1185G7 16GB 512SSD",
    price: 71000000,
    img: "./public/images/products/image08.png",
    description:
        "لپ‌تاپ دل XPS با طراحی زیبا و پردازنده i7، ۱۶ گیگابایت رم و صفحه‌نمایش باکیفیت، انتخابی عالی برای کاربران حرفه‌ای و علاقه‌مندان به تکنولوژی.",
  },
  {
    id: 9,
    title: "لپ تاپ 14 اینچی ایسوس مدل ZenBook 14 - Ryzen 5 5500U 8GB 512SSD",
    price: 38000000,
    img: "./public/images/products/image09.png",
    description:
        "لپ‌تاپ سبک و زیبا از سری ZenBook با پردازنده Ryzen 5 و ۸ گیگابایت رم. مناسب برای کارهای روزمره و سبک با باتری قوی.",
  },
  {
    id: 10,
    title:
        "لپ تاپ 15.6 اینچی ام‌اس‌آی مدل GF63 Thin 11SC - Core i5 11400H 16GB 512SSD",
    price: 46000000,
    img: "./public/images/products/image10.png",
    description:
        "لپ‌تاپ قدرتمند MSI با پردازنده i5 نسل ۱۱، ۱۶ گیگابایت رم و کارت گرافیک مناسب. گزینه‌ای عالی برای گیمرها و کاربران حرفه‌ای.",
  },
  {
    id: 11,
    title: "لپ تاپ 15.6 اینچی اچ‌پی مدل Pavilion 15 - Core i5 1235U 8GB 512SSD",
    price: 34000000,
    img: "./public/images/products/image11.png",
    description:
        "لپ‌تاپ اقتصادی اچ‌پی با پردازنده i5 نسل ۱۲، ۸ گیگابایت رم و ۵۱۲ گیگابایت حافظه SSD، مناسب برای استفاده‌های روزمره و تجاری.",
  },
  {
    id: 12,
    title: "لپ تاپ 16 اینچی اپل مدل MacBook Pro 2021 M1 Pro 16GB 1TB SSD",
    price: 85000000,
    img: "./public/images/products/image12.png",
    description:
        "مک‌بوک پرو با پردازنده M1 Pro و ۱۶ گیگابایت رم، مناسب برای کاربران حرفه‌ای اپل که به دنبال عملکرد بی‌نظیر در کارهای سنگین و حرفه‌ای هستند.",
  },
];
const wrapper = document.querySelector('.wrapper')
const basketWrapper = document.querySelector('.basket-wrapper')
const openBasketButton =basketWrapper.querySelector('.open-basket')
const mainCountTag = basketWrapper.querySelector('.count')
const basketMain = basketWrapper.querySelector('.basket-main')
const basketFooter = basketWrapper.querySelector('.basket-footer')
const secondCounterTag = basketWrapper.querySelector('.products-count')
const basketScreen = basketWrapper.querySelector('.basket-screen')
const closeBasket = basketWrapper.querySelector('.close-basket')
const emptyBasketButton = basketWrapper.querySelector('.clear-button')
let targetId = null
let index =null
let baskets = []
function showProducts(){
  let newArticle = null
  const fragmentElement = document.createDocumentFragment()
  products.forEach(product => {
    newArticle = document.createElement('article')
    newArticle.innerHTML = `
      <header class="product-header">
            <img
              src="${product.img}"
              class="product-img"
              alt=""
            />
          </header>
          <main class="product-body">
            <h3 class="product-title">
              ${product.title}
            </h3>
            <p class="desc">
              ${product.description}
            </p>
          </main>
          <footer class="product-footer">
            <p class="price">${product.price.toLocaleString()} ت</p>
            <button class="add-to-cart" data-id="${product.id}">
              <i class="bx bx-cart-alt"></i>
              افزودن به سبد
            </button>
          </footer>
    `
    fragmentElement.appendChild(newArticle)
  })
  wrapper.appendChild(fragmentElement)
}
function setEmptyBasket(){
  basketMain.innerHTML = `
      <p class="empty-basket">
                سبد خرید شما خالی می باشد :(
     </p>
    `
  basketFooter.style.display = 'none'
  secondCounterTag.classList.add('hidden')
}
function showBasketWrapper(){
  basketMain.innerHTML = ''
  basketScreen.classList.remove('hidden')
  if (baskets.length === 0){
    setEmptyBasket()
  }else {
    basketFooter.style.display = 'flex'
    secondCounterTag.classList.remove('hidden')
    secondCounterTag.textContent = baskets.length.toLocaleString()
    addProductBasketToDom()
    calculateTotalPrice()
  }
}
function addProductBasketToDom(){
  let newArticle = null
  const fragmentElement = document.createDocumentFragment()
  baskets.forEach(product => {
    newArticle = document.createElement('article')
    newArticle.className = 'basket-item'
    newArticle.innerHTML = `
      <div class="flex-center">
        <img src="${product.img}" alt="" />
        <div class="basket-item_details">
          <p class="basket-item_title">${product.title}</p>
          <p class="basket-item_price">${product.price}</p>
        </div>
        <div>
          <div class="buttons">
            <button class="increase" data-id = ${product.id.toLocaleString()}>
              <i class="bx bx-plus"></i>
            </button>
            <button class="remove-button" data-id = ${product.id.toLocaleString()}>
              <!-- Boxicons trash icon -->
              <i class="bx bx-trash"></i>
            </button>
            <button class="decrease" data-id = ${product.id.toLocaleString()}>
              <!-- Decrease icon -->
              <i class="bx bx-minus"> </i>
            </button>
          </div>
          <div class="product-count-card">
            <span>تعداد:</span>
            <span class="product-count">${product.productCount}</span>
          </div>
        </div>
      </div>
    `
    fragmentElement.appendChild(newArticle)
  })
  basketMain.appendChild(fragmentElement)
}
function calculateTotalPrice(){
  let sum = 0
  baskets.forEach(product => {
    sum += (product.price * product.productCount)
  })
  basketWrapper.querySelector('.total-price').textContent = `${sum} تومان`
}
function showMainCounterTag(){
  mainCountTag.className = 'count'
  mainCountTag.textContent = baskets.length.toLocaleString()
}
function hideMainCounterTag(){
  mainCountTag.className = 'count hidden'
}
function isExistProductInBasket(targetId){
  return baskets.some(product => {
    return product.id === targetId
  })
}
function findIndexProductInBasket(targetId){
  return baskets.findIndex(product => {
    return product.id === targetId
  })
}
function addProductObjectToBasket(targetId){
  console.log(targetId)
  let targetProduct = products.find(product => {
    return product.id === targetId
  })
  let copiedProduct = {...targetProduct, productCount: 1}

  baskets.push(copiedProduct)
}
function addProductNumberToBasket(targetId){

}
function resetBaskets(targetId, action){
  index = findIndexProductInBasket(targetId)
  let currentProductCount = baskets[index].productCount
  if (action === 'add'){
    if (currentProductCount < 10){
      currentProductCount ++
    }
  }else {
    if (currentProductCount > 1){
      currentProductCount --
    }
  }
  baskets[index].productCount = currentProductCount
  return currentProductCount
}
function hideBasketModalScreen(){
  basketScreen.classList.add('hidden')
}
function setBasketInLocalStorage(){
  localStorage.setItem('localBasket', JSON.stringify(baskets))
}
function emptyBasket(){
  baskets = []
  setEmptyBasket()
  setBasketInLocalStorage()
  mainCountTag.textContent = '0'
  hideMainCounterTag()
}
/*===================================Listener=======================================*/
openBasketButton.addEventListener('click', ()=> {
  showBasketWrapper()
})
wrapper.addEventListener('click', event => {
  let targetBtn = event.target.closest('.add-to-cart')
  if (targetBtn){
    targetId = +targetBtn.dataset.id
    if (isExistProductInBasket(targetId)){
      index = findIndexProductInBasket(targetId)
      baskets[index].productCount++
    }else {
      addProductObjectToBasket(targetId)
      showMainCounterTag()
    }
    setBasketInLocalStorage()
    targetBtn.style.pointerEvents = 'none'
    targetBtn.style.cursor = 'not-allowed'
    console.log(baskets)
    targetBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g>
          <!-- پس‌زمینهٔ ملایم -->
          <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
          <!-- آرک سفید با گوشه‌های گرد که می‌چرخه -->
          <circle cx="8" cy="8" r="6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-dasharray="30 40" transform="rotate(0 8 8)">
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 8 8"
              to="360 8 8"
              dur="0.9s"
              repeatCount="indefinite" />
          </circle>
        </g>
      </svg>
        افزودن به سبد
    `
    Toast.fire({
      title: 'محصول شما با موفقیت به سبد خرید اضافه شد',
      icon: 'success',
      didClose: () => {
        targetBtn.style.pointerEvents = 'visible'
        targetBtn.style.cursor = 'pointer'
        targetBtn.innerHTML = `
          <i class="bx bx-cart-alt"></i>
              افزودن به سبد
        `
      }
    });
  }
})
closeBasket.addEventListener('click', ()=> {
  hideBasketModalScreen()
})
basketScreen.addEventListener('click', event => {
  if (!event.target.closest('.open-basket') && !event.target.closest('.basket')){
    hideBasketModalScreen()
  }
})
basketMain.addEventListener('click', event => {
  let targetTrashButton = event.target.closest('.remove-button')
  let targetIncreaseButton = event.target.closest('.increase')
  let targetDecreaseButton = event.target.closest('.decrease')

  if (targetTrashButton){
    targetId = +targetTrashButton.dataset.id
    index = findIndexProductInBasket(targetId)
    targetTrashButton.parentElement.parentElement.parentElement.parentElement.remove()
    baskets.splice(index , 1)
    if (baskets.length === 0){
      setEmptyBasket()
      hideMainCounterTag()
    }else {
      mainCountTag.textContent = baskets.length.toLocaleString()
    }
    Toast.fire({
      title: 'محصول شما با موفقیت از سبد خرید حذف شد',
      icon: 'success',
    });
  }else {
    if (targetIncreaseButton){
      targetId = +targetIncreaseButton.dataset.id
      targetIncreaseButton.parentElement.parentElement.parentElement.parentElement.querySelector('.product-count').textContent = resetBaskets(targetId,'add').toLocaleString()
    }else if(targetDecreaseButton){
      targetId = +targetDecreaseButton.dataset.id
      targetDecreaseButton.parentElement.parentElement.parentElement.parentElement.querySelector('.product-count').textContent = resetBaskets(targetId,'minus').toLocaleString()
    }
  }
  calculateTotalPrice()
  console.log(baskets)
  setBasketInLocalStorage()
})
emptyBasketButton.addEventListener('click', ()=> {
  emptyBasket()
})
showProducts()
window.onload = function (){
  /*localStorage.clear()*/
  const savedBaskets = JSON.parse(localStorage.getItem('localBasket'))
  if (savedBaskets){
    savedBaskets.forEach(item => {
      baskets.push(item)
      showMainCounterTag()
    })
  }
}