const dadoQueVemDoInput = document.getElementById("cep")

async function consultar() {
    const response = await fetch(`https://viacep.com.br/ws/${dadoQueVemDoInput.value}/json/`)

    let endereco = await response.json() 

    document.getElementById("textCEP").innerText = endereco.bairro

    console.log(endereco)
}

function math() {
    console.log(2*3)
}