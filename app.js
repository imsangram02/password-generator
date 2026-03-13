let generatebox=document.getElementById("submit");
let inputbox=document.getElementById("input");
let resetbox=document.getElementById("reset");
let copybox=document.getElementById("copy");
let char="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
generatebox.addEventListener("click",function(){
    let store="";
  for(let i=0;i<8;i++){
let a= Math.floor(Math.random()*char.length);
 store=store+char[a];
  }
  inputbox.value=store;

})
resetbox.addEventListener("click",function(){
    inputbox.value=""
})

copybox.addEventListener("click",function(){
    inputbox.select();
    document.execCommand("copy");
})