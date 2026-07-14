const loginCard = document.getElementById("loginCard");
const dashboard = document.getElementById("dashboard");
const message = document.getElementById("message");

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click",function(){

if(password.type==="password"){

password.type="text";
togglePassword.innerHTML='<i class="fa fa-eye-slash"></i>';

}
else{

password.type="password";
togglePassword.innerHTML='<i class="fa fa-eye"></i>';

}

});

function login(){

let username=document.getElementById("username").value;

let pass=document.getElementById("password").value;

if(username==="admin" && pass==="admin"){

loginCard.style.display="none";

dashboard.style.display="block";

document.getElementById("welcome").innerHTML="Welcome, "+username;

updateTime();

setInterval(updateTime,1000);

}
else{

message.innerHTML="Invalid Username or Password";

}

}

function updateTime(){

let now=new Date();

document.getElementById("datetime").innerHTML=now.toLocaleString();

}

function logout(){

dashboard.style.display="none";

loginCard.style.display="block";

document.getElementById("username").value="";

document.getElementById("password").value="";

message.innerHTML="";

}