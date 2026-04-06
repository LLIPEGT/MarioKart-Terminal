
//Criação de personagens (Objetos)
const player1 = {
    NOME: "Mario",
    VELOCICADE: 4,
    MANOBRABILIDADE: 3,
    PODER: 3,
    PONTOS: 0, 
};

const player2 = {
    NOME: "Luigi",
    VELOCICADE: 3,
    MANOBRABILIDADE: 4,
    PODER: 4,
    PONTOS: 0,
}

async function getRandomBlock() {
    const block = Math.random();
    let result;

    switch (true) {
        case block < 0.33:
            result = "RETA";
            break;
        case block < 0.66:
            result = "CURVA";
            break;
        default:
            result = "CONFRONTO";
            break;
    }

    return result;
}

async function rollDice() {
    const roll = Math.floor(Math.random() * 6) + 1;

    return roll;
}

async function logRollResult(player, block, diceResult, attribute) {
    return console.log(`${player} 🎲 rolou um dado de ${block} usando ${diceResult} + ${attribute} = ${diceResult+attribute}`);
}

function whatWinner(totalTestSkill1, totalTestSkill2) {
    if (totalTestSkill1 > totalTestSkill2) {
        player1.PONTOS++;
        return {
            name: player1.NOME,
            result: totalTestSkill1,
        };
    } else if (totalTestSkill2 > totalTestSkill1) {
        player2.PONTOS++;
        return {
            name: player2.NOME, result: totalTestSkill2, flag: 0
        };
    } else {
        return {
            name: "Empate",  
            result: totalTestSkill1
        };
    }
}

async function playerWinner(player) {
    console.log(`\n🏁🚩${player} é o grande vencedor da corrida!`);
}

async function playRaceEngine(player1, player2) {
    let finishWinner1 = 0;
    let finishWinner2 = 0;
   for (let i = 1; i <= 5; i++) {
        console.log(`\n🏁 Rodada ${i}`);
        
        //Sortear bloco
        let block = await getRandomBlock();
        console.log(`Bloco: ${block}`);

        //Rolar o dado
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        //teste de habilidade
        let totalTestSkill1;
        let totalTestSkill2;

        //Calcular o resultado do teste de habilidade com base no bloco sorteado
        if (block === "RETA") {
            totalTestSkill1 = diceResult1 + player1.VELOCICADE;
            totalTestSkill2 = diceResult2 + player2.VELOCICADE;

            await logRollResult(player1.NOME, block, diceResult1, player1.VELOCICADE);
            await logRollResult(player2.NOME, block, diceResult2, player2.VELOCICADE);
        } 
        if (block === "CURVA") {
            totalTestSkill1 = diceResult1 + player1.MANOBRABILIDADE;
            totalTestSkill2 = diceResult2 + player2.MANOBRABILIDADE;
            await logRollResult(player1.NOME, block, diceResult1, player1.MANOBRABILIDADE);
            await logRollResult(player2.NOME, block, diceResult2, player2.MANOBRABILIDADE);
        } 
        if (block === "CONFRONTO") {
            let power1 = diceResult1 + player1.PODER;
            let power2 = diceResult2 + player2.PODER;

            console.log(`${player1.NOME} confrontou ${player2.NOME} 🥊`);
            await logRollResult(player1.NOME, block, diceResult1, player1.PODER);
            await logRollResult(player2.NOME, block, diceResult2, player2.PODER);
            
            if(power1 < power2 && player1.PODER> 0) {
                console.log(`${player2.NOME} venceu o confronto! ${player1.NOME} perdeu 1 ponto!`);
                player1.PODER--;
                
            };
            if(power2 < power1 && player2.PODER > 0) {
                console.log(`${player1.NOME} venceu o confronto! ${player2.NOME} perdeu 1 ponto!`);
                player2.PODER--;                
            }
            if(power1 == power2) {
                console.log("Empate no confronto! Ninguém perde pontos.");
            }
            
            totalTestSkill1 = power1;
            totalTestSkill2 = power2;
        }

        //Verificar o vencedor da rodada
        let winner = whatWinner(totalTestSkill1, totalTestSkill2);
        console.log(`🏆 Vencedor da rodada: ${winner.name} com a pontuação de ${winner.result}`);
        console.log('----------------------------------------------------------------');
        
   }
   
   //Verificando quem é campeão do torneio
   if(player1.PONTOS > player2.PONTOS) 
        return playerWinner(player1.NOME);

   else if(player2.PONTOS > player1.PONTOS)
        return playerWinner(player2.NOME);

   else 
        return console.log("\n🤝 A corrida terminou em empate!");
   
}

(async function main() {
    console.log(
        `🏁🚨Corrida entre ${player1.NOME} e ${player2.NOME} começando...`    
    )

    await playRaceEngine(player1, player2);
})();
