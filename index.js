//Grab the ID from html where the input would be at
let input1 =document.getElementById("inputText1");
//Grab the button from html so you can use it with the addeventlistner function
const OutputButton = document.getElementById("ReverseButton");
//Must use click as its straightforward
//Use wrapper function so the addEventListener can read the function
//clearer
OutputButton.addEventListener("click",function(){
    ReverseString(input1.value);
});

//Simple function to reverse the string
function ReverseString(word){
    let reverseinput="";
 for(let i = word.length-1; i >=0 ;i--){
   reverseinput +=word[i];   
 }
 //grab the p id with the use of .textcontent and make it equal
 //to the reverse input
 document.getElementById("Reverse").textContent = reverseinput;
}
//-------------------------Part 2------------------------------

let input2 = document.getElementById("inputText2");
const OutputButton2 = document.getElementById("PalindromeButton");

OutputButton2.addEventListener("click", function(){
    isPalindrome(input2.value);
});

function isPalindrome(input2){

let numberSequence = input2.toString();
let l = 0;
let r = numberSequence.length-1;

if(input2<0){
      document.getElementById("PalindromeOutput").textContent = "Not a Palindrome";
      return;
}
if(input2 == ""){
         document.getElementById("PalindromeOutput").textContent = "No number has been entered";
      return; 
}

while(l<r){
    if(numberSequence[l]!=numberSequence[r]){
     document.getElementById("PalindromeOutput").textContent = "Not a Palindrome";
     return;
    }
    l++;
    r--;


}
     document.getElementById("PalindromeOutput").textContent = "Is a Palindrome";
     return;

    
}
//-------------------------Part 3------------------------------

let subtotal = document.getElementById("inputSubtotal");
let percentage = document.getElementById("inputTipPercentage");
let totalButton = document.getElementById("Calculate")

totalButton.addEventListener("click", function(){
    calculation(Number(subtotal.value), Number(percentage.value));
});


function calculation(subtotal,percentage){
    percentage = percentage/100;
    let tip = subtotal *percentage;
    let total = subtotal+tip;

    document.getElementById("CalculationTotal").textContent = "$"+total;
    return; 
}




