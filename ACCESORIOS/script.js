let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCart(){
  let list = document.getElementById("cart-items");
  let totalEl = document.getElementById("total");
  let count = document.getElementById("count");

  if(!list) return;

  list.innerHTML="";
  let total=0;

  cart.forEach((item,i)=>{
    total += item.price * item.qty;

    list.innerHTML += `
    <li>
    ${item.name} x${item.qty} - $${item.price*item.qty}
    <button onclick="changeQty(${i},1)">+</button>
    <button onclick="changeQty(${i},-1)">-</button>
    <button onclick="removeItem(${i})">❌</button>
    </li>`;
  });

  totalEl.innerHTML="Total: $"+total;
  count.innerHTML=cart.length;

  localStorage.setItem("cart",JSON.stringify(cart));
}

function addToCart(name,price){
  let item = cart.find(p=>p.name===name);
  if(item){item.qty++;}
  else{cart.push({name,price,qty:1});}
  updateCart();
}

function changeQty(i,n){
  cart[i].qty+=n;
  if(cart[i].qty<=0) cart.splice(i,1);
  updateCart();
}

function removeItem(i){
  cart.splice(i,1);
  updateCart();
}

function toggleCart(){
  document.getElementById("cart").classList.toggle("active");
}

function buyNow(name,price){
  let numero="573000000000";
  let msg=`Producto: ${name} - $${price}`;
  window.open(`https://wa.me/${numero}?text=${msg}`);
}

function checkout(){
  let nombre=document.getElementById("nombre").value;
  let direccion=document.getElementById("direccion").value;
  let ciudad=document.getElementById("ciudad").value;

  let numero="573000000000";

  let msg=`Pedido ACCESORIO.NM%0A${nombre}%0A${ciudad}%0A${direccion}%0A`;

  let total=0;

  cart.forEach(p=>{
    msg+=`${p.name} x${p.qty} - $${p.price*p.qty}%0A`;
    total+=p.price*p.qty;
  });

  msg+=`Total: $${total}`;

  window.open(`https://wa.me/${numero}?text=${msg}`);
}

updateCart();