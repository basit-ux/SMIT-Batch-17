 // 1 switch 
    var formSignin = document.getElementById("form-signin");
    var formSignup = document.getElementById("form-signup");
    var registeredEmail = "";
    var registeredPass = "";

    document.getElementById("go-signup").onclick = function(){
        formSignin.classList.add("hidden-form");
        formSignup.classList.remove("hidden-form");
    };

    document.getElementById("go-signin").onclick = function(){
        formSignup.classList.add("hidden-form");
        formSignin.classList.remove("hidden-form");
    };

    // 2 register 
    formSignup.onsubmit = function(e){
        e.preventDefault();
        registeredEmail = document.getElementById("su-email").value.trim().toLowerCase();
        registeredPass = document.getElementById("su-pass").value;
        alert("Registered Successfully!");
        this.reset();
        formSignup.classList.add("hidden-form");
        formSignin.classList.remove("hidden-form");
    };

    // 3 Login 
    formSignin.onsubmit = function(e){
        e.preventDefault();
        var email = document.getElementById("si-email").value.trim().toLowerCase();
        var pass = document.getElementById("si-pass").value;

        if(email === registeredEmail && pass === registeredPass){
            alert("Login Successful: " + email);
        } else {
            alert("Invalid Email or Password!");
        }
        this.reset();
    };