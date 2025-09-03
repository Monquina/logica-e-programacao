function somarDoisNumeros(valor1, valor2){
    const resultado = valor1 + valor2;
    return resultado;

}

function mediaDeDoisNumeros(valor1, valor2){

    //soma todos os valores
    const resultadoSomaDeDoisValores = somaDoisNumeros(valor1, valor2);

    //media dos valores
    const resultadoMediaDeDoisValores = resultadoSomaDeDoisValores / 2;

    //retornar o resultado
    return resultadoMediaDeDoisValores;

}

module.exports = {
    somarDoisNumeros
}