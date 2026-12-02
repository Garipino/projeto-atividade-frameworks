function cadastro(){
    var name = document.getElementById("name").value.trim();
    var password = document.getElementById("senha-1").value.trim();
    var email = document.getElementById("email-input").value.trim();
    var passConfirm = document.getElementById("senha-2").value.trim();

    if (name == "" || email == "" || password == ""){
        alert("Dados não inseridos");
        return;
    }if(password.length < 8){
        alert("A senha deve conter 8 caracteres");
        return;
    }if(password !== passConfirm){
        alert("As senhas não coincidem");
        return;
    }

    try{
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        usuarios.push({'name': name, 'email': email, 'password': password});
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        alert("funfou");
    }catch(error){
        alert("Erro ao cadastrar usuário!")
    }
    document.getElementById("name").value = "";
    document.getElementById("senha-1").value = "";
    document.getElementById("email-input").value = "";
    document.getElementById("senha-2").value = "";
}

function password1(){
    const textSenha = document.getElementById("ver-senha")
    const senha = document.getElementById("senha-1")
    const senha2 = document.getElementById("senha-2")
    const olho = document.getElementById("olho")
    
    if  (olho.classList.contains("fa-eye-slash") && textSenha.textContent == "Ver Senha") {
        olho.classList.replace("fa-eye-slash", "fa-eye");
        senha.type = "text"
        senha2.type = "text"
        textSenha.textContent = "Ocultar Senha"
    } else{
        olho.classList.replace("fa-eye", "fa-eye-slash");
        senha.type = "password"
        senha2.type = "password"
        textSenha.textContent = "Ver Senha"
    }
}

