let arr = [1,2,3,4,5];
let sum = 0;
for(let i = 0; i<arr.length;i++){
    sum = sum+arr[i];
    
}
console.log(sum);

//////<<<<<<<<<<<<<<<<<<<<<<<ASYNCHRONOUS>>>>>>>>>>>>>>>>>>//////////////////////////

function change(){
    let ele = document.getElementsByTagName("h1")
    ele[0].innerText = "hello world";
    ele[0].style.backgroundColor = "yellow";
}

function change1(){
    let ele1 = document.getElementById("one")
    ele1.innerHTML = "Hello BOSS";
    ele1.style.backgroundColor = "red";

}

function change2(){
    let ele2 = document.getElementsByClassName("two")
    ele2[0].innerHTML = "change took place";
}
