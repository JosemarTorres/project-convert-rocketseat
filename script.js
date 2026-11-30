// cotação de moedas do dia.
const USD = 5.56
const EUR = 6.09
const GBP = 7.28
const JPY = 0.035

// obtendo os elementos do formulário.
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// manipulando o input amount para receber somente números. 
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g
  amount.value = amount.value.replace(hasCharactersRegex, "")
})

// capturando o evento de submit no formulário. 
form.onsubmit = (event) => {
  event.preventDefault()

  switch (currency.value){
    case "USD":
      convertCurrency(amount.value, USD, "$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
    case "JPY":
      convertCurrency(amount.value, JPY, "¥")
      break
  }
}

// função para converter a moeda.
function convertCurrency(amount, price, symbol){
  try{

    // exibindo a cotação da moeda selecionada.
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // calcula o resultado total.
    let total = amount * price
    total = formatCurrencyBRL(total)

    // exibe o resultado total formatado. 
    result.textContent = `${total}`
    
    // aplica a classe que exibe o footer. 
    footer.classList.add("show-result")
    
  }catch (error){
    // remove a classe do footer (removendo ele).
    footer.classList.remove("show-result")

    console.log(error)
    alert("Não foi possível converter. Tente novamente mais tarde.")
  }
}

// formata a moeda em real brasileiro.
function formatCurrencyBRL(value){
  // o valor é convertido para number para possibilitar o uso do "toLocaleString" que formata no padrão BRL(R$ 00,00).
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}
