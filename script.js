const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signupForm");
const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");

goSignup.addEventListener("click", (e)=>{
    e.preventDefault();
    loginForm.classList.remove("active");
    signupForm.classList.add("active");
});


goLogin.addEventListener("click", (e)=>{
    e.preventDefault();
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
});

document.getElementById("submit").addEventListener("click", (e)=>{
    e.preventDefault();

    let user = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if(user === "" || email === "" || pass === ""){
        alert("Please fill the login form");
        return;
    }

   
    localStorage.setItem("loggedIn", "true");

    window.location.href = "destination.html";
});


document.getElementById("forgotpassword").addEventListener("click", ()=>{
    window.location.href = "forgot-password.html";
});


if (window.location.pathname.includes("index.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}
