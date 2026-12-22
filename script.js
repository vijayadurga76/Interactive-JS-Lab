// Crave Campus — Interactive JavaScript Lab Task 03
const canteenName = "Crave Campus"; // global scope
const gstRate = 0.05; // fixed application setting
const discountRate = 0.10;
const menu = [
  {name:"Rambo",price:180,tag:"CAMPUS FAVOURITE",desc:"A hearty, flavour-packed treat for a serious appetite.",image:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"},
  {name:"Chicken Fried Rice",price:60,tag:"WOK-TOSSED",desc:"Hot, savoury rice tossed up for your hunger pangs.",image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80"},
  {name:"Chicken Noodles",price:60,tag:"SLURP-WORTHY",desc:"A comforting noodle bowl packed with flavour.",image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=80"},
  {name:"Veg Fried Rice",price:40,tag:"VEG GOODNESS",desc:"Colourful, satisfying and just right for a quick bite.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"},
  {name:"Egg Rice",price:50,tag:"COMFORT BOWL",desc:"A delicious egg-and-rice combo made to hit the spot.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"},
  {name:"Masala Dosa",price:30,tag:"SOUTH INDIAN CLASSIC",desc:"Crispy golden dosa with a flavourful masala filling.",image:"https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80"},
  {name:"Fruit Juice",price:30,tag:"FRESH & COOL",desc:"A refreshing fruity sip to brighten your day.",image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=80"}
];
let cart = []; // let: cart can be updated while the app runs
const $ = id => document.getElementById(id);
const money = amount => "₹" + amount.toFixed(2);
function say(id,message){$(id).textContent=message;console.log(message);}

// MODULE 1 — Variables and scope
function calculateTotal(price,quantity){return price*quantity;} // declaration; parameters + return
const calculateGST = function(amount){return amount*gstRate;}; // function expression
const calculateDiscount = amount => amount*discountRate; // arrow function
function welcome(){console.log("Welcome to "+canteenName);} // no parameters, no return value
function scopeDemo(){
  var legacyNote="var is function-scoped";
  let currentCount=cart.length;
  const fixedGST=5;
  function billScope(){let temporaryBill=calculateTotal(60,2);return "Function scope: temporary bill = "+money(temporaryBill);}
  let blockNote="";
  if(true){let blockValue="let stays inside this block";const blockGST="const stays inside this block";blockNote=blockValue+"; "+blockGST;}
  function outerCart(){let outerValue="Cart information from outer function";function innerDisplay(){return "Lexical scope: inner function can access → "+outerValue;}return innerDisplay();}
  return ["Global scope: "+canteenName,legacyNote,"let cart item count = "+currentCount,"const GST = "+fixedGST+"%",billScope(),"Block scope: "+blockNote,outerCart()].join("\n");
}

// MODULE 2 — Function types and practical examples
const functionExamples={
  declaration:()=>"Function declaration (parameters + return value)\ncalculateTotal(60, 2) = "+money(calculateTotal(60,2))+"\nFunction without parameters / return value: welcome() logs a greeting to the console.",
  expression:()=>"Function expression\ncalculateGST(100) = "+money(calculateGST(100)),
  arrow:()=>"Arrow function\ncalculateDiscount(200) = "+money(calculateDiscount(200)),
  anonymous:()=>{const run=function(){return "Anonymous function used as a callback when this demo button was clicked.";};return run();},
  iife:()=>"IIFE example\n(function(){ return 'Canteen ready'; })()\nResult: Canteen ready"
};
(function initializeCanteen(){console.log(canteenName+" initialized");welcome();})(); // IIFE

// MODULE 3 — Mouse, keyboard, form, window and document events
function bindEvents(){
  $("mouseArea").addEventListener("click",()=>say("mouseOutput","click event: mouse clicked the demo area"));
  $("mouseArea").addEventListener("dblclick",()=>say("mouseOutput","dblclick event: demo area double-clicked"));
  $("mouseArea").addEventListener("mouseover",()=>{$("mouseOutput").textContent="mouseover event: pointer entered";});
  $("mouseArea").addEventListener("mouseout",()=>{$("mouseOutput").textContent="mouseout event: pointer left";});
  $("mouseArea").addEventListener("mousedown",()=>{$("mouseArea").style.background="#f15a24";$ ("mouseArea").style.color="#fff";});
  $("mouseArea").addEventListener("mouseup",()=>{$("mouseArea").style.background="";$ ("mouseArea").style.color="";});
  $("mouseArea").addEventListener("mousemove",e=>{$("mouseOutput").textContent="mousemove event: pointer at "+e.offsetX+", "+e.offsetY;});
  $("keyInput").addEventListener("keydown",e=>say("keyOutput","keydown: "+e.key));
  $("keyInput").addEventListener("keyup",e=>say("keyOutput","keyup: "+e.key));
  $("keyInput").addEventListener("input",e=>{$("keyOutput").textContent="input event: "+e.target.value;});
  $("demoName").addEventListener("focus",()=>say("formOutput","focus event: name field focused"));
  $("demoName").addEventListener("blur",()=>say("formOutput","blur event: name field lost focus"));
  $("demoChoice").addEventListener("change",e=>say("formOutput","change event: selected "+e.target.value));
  $("demoForm").addEventListener("submit",e=>{e.preventDefault();say("formOutput","submit event: Hello "+($("demoName").value.trim()||"student")+"! Category: "+$("demoChoice").value);});
  window.addEventListener("load",()=>{$("windowOutput").textContent="load event: page and resources finished loading.";});
  window.addEventListener("resize",()=>{$("windowOutput").textContent="resize event: viewport width "+window.innerWidth+"px";});
  window.addEventListener("scroll",()=>{$("windowOutput").textContent="scroll event detected";},{passive:true});
  document.addEventListener("DOMContentLoaded",()=>{$("windowOutput").textContent="DOMContentLoaded: page is ready.";});
}

// MODULE 4 — Event handling and programmatic triggers
function inlineDemo(){eventLog("Inline onclick event handler executed.");}
window.inlineDemo=inlineDemo;
function eventLog(message){$("triggerOutput").textContent=message+"\n"+$ ("triggerOutput").textContent;console.log(message);}
function listenerFunction(){eventLog("addEventListener() callback executed.");}
function bindTriggers(){
  $("propertyBtn").onclick=()=>eventLog("DOM event property onclick executed.");
  $("listenerBtn").addEventListener("click",listenerFunction);
  $("removeBtn").addEventListener("click",()=>{ $("listenerBtn").removeEventListener("click",listenerFunction);eventLog("removeEventListener() removed the registered listener. Click the listener button to test.");});
  $("triggerBtn").addEventListener("click",()=>{$("propertyBtn").click();eventLog("click() triggered the DOM property button programmatically.");});
  $("dispatchBtn").addEventListener("click",()=>{$("listenerBtn").dispatchEvent(new Event("click"));eventLog("dispatchEvent() sent a click event to the listener button.");});
  $("customBtn").addEventListener("click",()=>{const orderEvent=new CustomEvent("orderPlaced",{detail:{orderId:"DEMO-101",status:"Success"}});document.dispatchEvent(orderEvent);});
  document.addEventListener("orderPlaced",e=>eventLog("CustomEvent orderPlaced received: "+e.detail.orderId+" · "+e.detail.status));
  $("autoAddBtn").addEventListener("click",()=>{$("autoAddBtn").dataset.auto="true";const firstAdd=$("foodGrid").querySelector(".add-btn");if(firstAdd)firstAdd.click();eventLog("Auto Add used click() to activate the first Add to basket button.");});
}

// MODULE 5 — Browser popup boxes
function bindPopups(){
  $("alertBtn").addEventListener("click",()=>{alert("Hey foodie! Your next delicious campus moment is waiting. 🍽️");say("popupResult","alert() displayed a welcome notification.");});
  $("confirmBtn").addEventListener("click",()=>{const answer=confirm("Ready to treat yourself to something delicious?");say("popupResult","confirm() returned: "+answer);});
  $("promptBtn").addEventListener("click",()=>{const answer=prompt("What's your name, foodie?");say("popupResult",answer===null?"prompt() was cancelled.":"Hello, "+answer+"! Your name was collected using prompt().");});
}

// FOOD MENU + SHOPPING CART
function renderMenu(items=menu){
  $("foodGrid").innerHTML=items.map(item=>`<article class="food-card"><div class="food-photo"><img src="${item.image}" alt="${item.name}" loading="lazy"><span class="food-tag">${item.tag}</span></div><div class="food-info"><h3>${item.name}</h3><p>${item.desc}</p><div class="food-bottom"><span class="food-price">₹${item.price}</span><button class="add-btn" data-add="${item.name}">ADD TO BASKET +</button></div></div></article>`).join("")||'<p class="empty-cart">No matching cravings found. Try another search.</p>';
  $("menuCount").textContent=String(items.length).padStart(2,"0")+" ITEMS TO LOVE";
}
function addToCart(name,quantity=1){const food=menu.find(item=>item.name===name);if(!food)return;const existing=cart.find(item=>item.name===name);if(existing)existing.quantity+=quantity;else cart.push({...food,quantity});renderCart();}
function updateBill(){const subtotal=cart.reduce((sum,item)=>sum+calculateTotal(item.price,item.quantity),0);const discount=calculateDiscount(subtotal);const gst=calculateGST(subtotal-discount);const total=subtotal-discount+gst;$("subtotal").textContent=money(subtotal);$("discount").textContent="−"+money(discount);$("gst").textContent=money(gst);$("grandTotal").textContent=money(total);return{subtotal,discount,gst,total};}
function renderCart(){const count=cart.reduce((sum,item)=>sum+item.quantity,0);$("cartCount").textContent=count;$("navCartCount").textContent=count;$("cartItems").innerHTML=cart.length?cart.map(item=>`<div class="cart-row"><div><strong>${item.name}</strong><small>₹${item.price} each</small></div><div class="qty"><button data-qty="-1" data-name="${item.name}" aria-label="Decrease ${item.name}">−</button><b>${item.quantity}</b><button data-qty="1" data-name="${item.name}" aria-label="Increase ${item.name}">+</button></div><strong>${money(item.price*item.quantity)}<button class="remove-btn" data-remove="${item.name}">Remove item</button></strong></div>`).join(""):'<div class="empty-cart"><span>🥡</span><b>Your basket is waiting.</b><p>Pick something delicious from the menu to get started.</p><a href="#menu">Find your favourites ↑</a></div>';updateBill();}
function bindCart(){
  $("foodGrid").addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(button){addToCart(button.dataset.add);eventLog("Added "+button.dataset.add+" to basket.");}});
  $("foodGrid").addEventListener("dblclick",e=>{const card=e.target.closest(".food-card");if(card){const title=card.querySelector("h3").textContent;eventLog("dblclick event: viewing "+title+" card again.");}});
  $("cartItems").addEventListener("click",e=>{const qty=e.target.closest("[data-qty]");const remove=e.target.closest("[data-remove]");if(qty){const item=cart.find(x=>x.name===qty.dataset.name);item.quantity+=Number(qty.dataset.qty);if(item.quantity<=0)cart=cart.filter(x=>x.name!==item.name);renderCart();}if(remove){cart=cart.filter(x=>x.name!==remove.dataset.remove);renderCart();}});
  $("clearBtn").addEventListener("click",()=>{cart=[];renderCart();$("orderResult").hidden=true;});
  $("search").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();renderMenu(menu.filter(item=>item.name.toLowerCase().includes(q)));});
  $("search").addEventListener("keyup",e=>{if(e.key==="Escape"){e.target.value="";renderMenu();}});
  $("placeOrder").addEventListener("click",()=>{
    if(!cart.length){alert("Your basket is empty! Pick a delicious favourite first.");return;}
    const customerName=prompt("Before we prepare your order, what's your name?");
    if(customerName===null)return;
    if(!customerName.trim()){alert("Please enter your name to continue.");return;}
    const bill=updateBill();
    if(!confirm("Ready, "+customerName.trim()+"? Your total is "+money(bill.total)+". Place this order?"))return;
    const orderId="CC"+Date.now().toString().slice(-6);const itemCount=cart.reduce((n,x)=>n+x.quantity,0);
    $("orderResult").hidden=false;$("orderResult").textContent="You're all set, "+customerName.trim()+"! Order "+orderId+" is placed in this demo. "+itemCount+" item(s) · Total "+money(bill.total)+". No payment was collected.";
    console.log("Order placed",{orderId,customerName:customerName.trim(),...bill,items:cart});
    document.dispatchEvent(new CustomEvent("orderPlaced",{detail:{orderId,status:"Success"}}));
    alert("Order placed successfully, "+customerName.trim()+"! Thanks for choosing Crave Campus. ❤️");
    cart=[];renderCart();
  });
}
function runFunctionButtons(){document.querySelectorAll(".functionRun").forEach(button=>button.addEventListener("click",()=>say("functionOutput",functionExamples[button.dataset.kind]())));}
function initialize(){bindEvents();bindTriggers();bindPopups();bindCart();runFunctionButtons();$("scopeBtn").addEventListener("click",()=>say("scopeOutput",scopeDemo()));$("navToggle").addEventListener("click",()=>$("nav").classList.toggle("open"));$("nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("nav").classList.remove("open");});renderMenu();renderCart();}
initialize();
