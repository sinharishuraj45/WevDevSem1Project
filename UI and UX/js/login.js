const email = document.getElementById("emailinput");
const password = document.getElementById("passwordinput");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    if(email.value === "indumati@student.com" && password.value === "indu123"){
        window.location.href = "student.html"
    }else if(email.value === "bheem@admin.com" && password.value ==="bheem123"){
        window.location.href = "admin.html"
    }
    else{
        alert("invalid inputs");
        email.value = "";
        password.value = "";
    }
})