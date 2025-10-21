let pontos = 0
let tempoReacao = 0
let tempoFinal = 0
let nivel = 0
nivel = 1
basic.forever(function () {

})
input.onButtonPressed(Button.A, function () {
    let tempoInicial = 0
    tempoFinal = input.runningTime()
    tempoReacao = tempoFinal - tempoInicial
    if (nivel == 1 && tempoReacao < 1000) {
        pontos += 1
    } else if (nivel == 2 && tempoReacao < 700) {
        pontos += 2
    } else if (nivel == 3 && tempoReacao < 500) {
        pontos += 3
    } else {
        basic.showIcon(IconNames.No)
    }
    basic.showNumber(pontos)
    if (pontos >= 5 && nivel < 3) {
        nivel += 1
        basic.showString("Nível " + nivel)
    }
})
input.onButtonPressed(Button.B, function () {
    pontos = 0
    nivel = 1
    basic.showString("Início")
})

