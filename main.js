/*
Snack 1
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.

Snack2**
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
>

Tools 1:
-Array objects
-Log bici con il peso minore

Tools 2:
-Array objects
-Generate number random
-Array Name and Falli subiti
-Log
*/

//Array di oggetti che descrivono il nome e il peso della bici
const bici = [
    {
        name: 'BMX',
        peso: 7
    },
    {
        name: 'Specialized',
        peso: 7.5
    },
    {
        name: 'Trek',
        peso: 8.2
    },
    {
        name: 'Cannondale',
        peso: 7.8
    },
    {
        name: 'Bianchi',
        peso: 6
    },
    {
        name: 'Pinarello',
        peso: 7.1
    },
    {
        name: 'Scott',
        peso: 8.5
    },
    {
        name: 'Giant',
        peso: 7.9
    },
    {
        name: 'Cervélo',
        peso: 10
    },
    {
        name: 'Colnago',
        peso: 7.3
    }
];

let biciPesoMinore = bici[1]

for (let i = 0; i < bici.length; i++) {
    if (bici[i].peso < biciPesoMinore.peso) {
        biciPesoMinore = bici[i]
    }

}
console.log(biciPesoMinore);
const colEl = document.getElementById('col')
colEl.innerHTML = `QUESTA BICI ${biciPesoMinore.name} PESA ${biciPesoMinore.peso} KG ED E' LA PIU' LEGGERA`


//Snack number 2


function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}



let squadre = [{
    name: 'Juventus',
    punti_fatti: 0,
    falli_subiti: 0
},
{
    name: 'Milan',
    punti_fatti: 0,
    falli_subiti: 0
},
{
    name: 'Inter',
    punti_fatti: 0,
    falli_subiti: 0
},
{
    name: 'Lazio',
    punti_fatti: 0,
    falli_subiti: 0
},
{
    name: 'Roma',
    punti_fatti: 0,
    falli_subiti: 0
},
{
    name: 'Napoli',
    punti_fatti: 0,
    falli_subiti: 0
}
]



for (let i = 0; i < squadre.length; i++) {
    if (squadre[i].punti_fatti === 0 && squadre[i].falli_subiti === 0) {
        squadre[i].punti_fatti = getRandom(1, 20)
        squadre[i].falli_subiti = getRandom(1, 20)
    }
    console.log(squadre[i]);

}


const squadreName = []
for (let i = 0; i < squadre.length; i++) {
    const squadra = {
        name: squadre[i].name,
        falli_subiti: squadre[i].falli_subiti
    }
    squadreName.push(squadra)
}
console.log(squadreName);