const password = document.getElementById('password')
const eye = document.getElementById('eye')
const toggle =document.getElementById('btn')

toggle.addEventListener("click", (e) => {
    e.preventDefault(); 
    if (password.type === "password") {
        password.type = "text";
       eye.src = "image/eye-solid-full.svg";
    } else {
        password.type = "password";
        eye.src = "image/eye-slash-solid-full.svg";
    }
});

