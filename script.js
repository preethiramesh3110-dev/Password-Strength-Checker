const password = document.getElementById("password");
const result = document.getElementById("result");
const bar = document.getElementById("bar");

password.addEventListener("input", checkStrength);

function checkStrength(){

    let pass = password.value;

    let score = 0;

    if(pass.length >= 8)
        score++;

    if(/[A-Z]/.test(pass))
        score++;

    if(/[a-z]/.test(pass))
        score++;

    if(/[0-9]/.test(pass))
        score++;

    if(/[!@#$%^&*(),.?":{}|<>]/.test(pass))
        score++;

    if(score <= 2){
        result.innerHTML = "Weak Password";
        result.style.color = "red";
        bar.style.width = "33%";
        bar.style.background = "red";
    }

    else if(score <= 4){
        result.innerHTML = "Medium Password";
        result.style.color = "orange";
        bar.style.width = "66%";
        bar.style.background = "orange";
    }

    else{
        result.innerHTML = "Strong Password";
        result.style.color = "green";
        bar.style.width = "100%";
        bar.style.background = "green";
    }
}

function togglePassword(){

    if(password.type=="password")
        password.type="text";
    else
        password.type="password";

}