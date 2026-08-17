

async function consultar() {
    const response = await fetch(`https://viacep.com.br/ws/${55008090}/json/`)

    let endereco = await response.json() 

    console.log(endereco)
}

function math() {
    console.log(2*3)
}