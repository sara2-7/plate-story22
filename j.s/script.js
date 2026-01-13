
var allproducts = document.querySelectorAll(".products .box");
var div = document.querySelector("#cart");
var button = document.querySelector("#showcartBtn");
var totalText = document.getElementById("cart-total");
var itemsList = document.getElementById("cart-items");

var total = 0;
var items = [];


allproducts.forEach(function(item) {
  var btn = item.querySelector("button"); 
  var name = item.querySelector("h3").textContent;
  var priceText = item.querySelector("p").textContent;
  var price = Number(priceText.replace("$", ""));

  
  btn.onclick = function() {
    total = total + price;
    items.push(name + " - " + priceText);


    var listText = "";
    for (var i = 0; i < items.length; i++) {
      listText += items[i] + "\n";
    }
    itemsList.textContent = listText;

    
    if (items.length > 0) {
      button.style.display = "block";
    }
  };
});


button.onclick = function() {
  totalText.textContent = total;
};


