<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">

<title>Curso Segurança Privada</title>

<style>
body{
    margin:0;
    font-family:Arial, sans-serif;
    background:#0f172a;
    color:white;
}

#app{
    display:flex;
}

.sidebar{
    width:250px;
    background:#1e293b;
    height:100vh;
    padding:20px;
    position:fixed;
}

.sidebar h2{
    color:#38bdf8;
}

.sidebar button{
    width:100%;
    margin:5px 0;
    padding:8px;
    background:none;
    border:none;
    color:#cbd5e1;
    text-align:left;
    cursor:pointer;
}

.sidebar button:hover{
    color:#38bdf8;
}

.content{
    margin-left:250px;
    padding:40px;
    width:100%;
}

.card{
    background:#1e293b;
    padding:20px;
    border-radius:10px;
    margin-bottom:20px;
}

input, button{
    padding:8px;
    margin:5px 0;
}

button.primary{
    background:#38bdf8;
    border:none;
    cursor:pointer;
}
button.primary:hover{
    opacity:0.8;
}
</style>
</head>
<body>

<div id="app"></div>

<script>
// ================= LOGIN =================
function loginScreen(){
    document.getElementById("app").innerHTML = `
        <div style="margin:auto;text-align:center;width:300px;">
            <h1>Curso Segurança Privada</h1>
            <input id="name" placeholder="Digite seu nome"><br>
            <button class="primary" onclick="login()">Entrar</button>
        </div>
    `;
}

function login(){
    const name = document.getElementById("name").value;
    if(name){
        localStorage.setItem("student", name);
        mainApp();
    }
}

// ================= APP PRINCIPAL =================
function mainApp(){
    const name = localStorage.getItem("student");

    document.getElementById("app").innerHTML = `
        <div class="sidebar">
            <h2>Bem-vindo</h2>
            <p>${name}</p>
            <hr>
            <button onclick="loadModule(1)">Módulo 1</button>
            <button onclick="loadModule(2)">Módulo 2</button>
            <button onclick="loadModule(3)">Módulo 3</button>
            <button onclick="quiz()">Quiz</button>
            <button onclick="certificate()">Certificado</button>
            <button onclick="logout()">Sair</button>
        </div>
        <div class="content" id="content"></div>
    `;
    loadModule(1);
}

// ================= MÓDULOS =================
function loadModule(id){
    const content = document.getElementById("content");

    const modules = {
        1:`<div class="card">
            <h2>Conceito de Segurança Privada</h2>
            <p>Proteção de pessoas, patrimônios e informações.</p>
            <iframe width="100%" height="300" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            frameborder="0" allowfullscreen></iframe>
        </div>`,

        2:`<div class="card">
            <h2>Áreas de Atuação</h2>
            <ul>
                <li>Vigilância Patrimonial</li>
                <li>Transporte de Valores</li>
                <li>Escolta Armada</li>
            </ul>
        </div>`,

        3:`<div class="card">
            <h2>Legislação</h2>
            <p>Lei nº 7.102/1983 regulamenta a atividade.</p>
        </div>`
    };

    content.innerHTML = modules[id];
}

// ================= QUIZ =================
function quiz(){
    document.getElementById("content").innerHTML = `
        <div class="card">
            <h2>Quiz Final</h2>
            <p>1) Quem regulamenta a segurança privada?</p>
            <button onclick="answer(true)">Polícia Federal</button>
            <button onclick="answer(false)">Prefeitura</button>
        </div>
    `;
}

function answer(correct){
    if(correct){
        localStorage.setItem("score", 1);
        alert("Resposta correta!");
    }else{
        localStorage.setItem("score", 0);
        alert("Resposta incorreta!");
    }
}

// ================= CERTIFICADO =================
function certificate(){
    const score = localStorage.getItem("score");
    const name = localStorage.getItem("student");

    if(score == 1){
        document.getElementById("content").innerHTML = `
            <div class="card">
                <h1>Certificado</h1>
                <p>Certificamos que <strong>${name}</strong> concluiu o Curso de Segurança Privada.</p>
                <button class="primary" onclick="window.print()">Imprimir</button>
            </div>
        `;
    }else{
        alert("Você precisa passar no quiz!");
    }
}

// ================= LOGOUT =================
function logout(){
    localStorage.clear();
    loginScreen();
}

// INICIAR
if(localStorage.getItem("student")){
    mainApp();
}else{
    loginScreen();
}
</script>

</body>
</html>