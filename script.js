//  <!-- Product 1 : baskets -->

var p =document.getElementById("plus")
var m =document.getElementById("m")
p.addEventListener("click", function() {
 

  var q=document.getElementById("q")
    let current = Number(q.textContent);
    let newq = current +1
    q.textContent = newq;
 
       var t = document.getElementById("total")
  let to =  newq*100
  t.textContent = to + "$";

   
});

m.addEventListener("click", function() {
   
    let current = Number(q.textContent);
    if (current<=0){
 return;
    }
   
  var t = document.getElementById("total")
   let newq = current -1
   q.textContent = newq;
  let to =  newq*100
  t.textContent = to + "$";

});

//  <!-- Product 2 : socks -->

var p1 =document.getElementById("p1")
var m1 =document.getElementById("m1")
p1.addEventListener("click", function() {

  var q1=document.getElementById("q1")
    let current = Number(q1.textContent);
    let newq=current+1;

    q1.textContent = newq;

    
});

m1.addEventListener("click", function() {
   
    let current = Number(q1.textContent);
    if (current<=0){
 return;
    }
   q1.textContent = current - 1;
});



//  <!-- Product 3 : bag -->

var p2 =document.getElementById("p2")
var m2 =document.getElementById("m2")
p2.addEventListener("click", function() {
   

  var q2=document.getElementById("q2")
    let current = Number(q2.textContent);
    q2.textContent = current + 1;
});

m2.addEventListener("click", function() {
   
    let current = Number(q2.textContent);
    if (current<=0){
 return;
    }
   q2.textContent = current - 1;
});



// delete script

//  <!-- Product 1 : baskets -->

t1.addEventListener("click",function(){
     var div = document.getElementById("basket");
    div.remove();  
    

})

// <!-- Product 2 : socks -->

t2.addEventListener("click",function(){
     var div = document.getElementById("socks");
    div.remove();  
    

})

// <!-- Product 3 : bag -->

t3.addEventListener("click",function(){
     var div = document.getElementById("bag");
    div.remove();  
    

})


// like script
//  <!-- Product 1 : baskets -->

l1.addEventListener("click",function(){
   

   let d=document.getElementById("l1")
   if (d.style.color != "red" ){

d.style.color = "red" 
   }
   else{
    d.style.color = "black"
   }
    

})

// <!-- Product 2 : socks -->
l2.addEventListener("click",function(){
 
       let d=document.getElementById("l2")
   if (d.style.color != "red" ){

d.style.color = "red" 
   }
   else{
    d.style.color = "black"
   }

})


// <!-- Product 3 : bag -->
l3.addEventListener("click",function(){
     let d=document.getElementById("l3")
   if (d.style.color != "red" ){

d.style.color = "red" 
   }
   else{
    d.style.color = "black"
   }
    

})


