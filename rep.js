// const player = "Rein"
// const opponent = "Regain"
// const game = "AmazingFighteer"
// let points = 0
// let hasWon = false

// points += 90
// hasWon = true

// if (hasWon) {
//     console.log(`${player} got ${points} points and won the ${game} game!`)

// } else {
//     console.log(`The winner is ${opponent}! ${player} lost the game.`)
// }



// let myCourses = ["Learn CSS Animations", "UI Design Fundamentals", "Intro to Clean Code"]

// function logCourses(arr) {
//     for (let i = 0; i < arr.length; i++)
//         console.log(arr[i])
// }

// logCourses(myCourses)



// let data = [
//     {
//         player: "Jane",
//         score: 65
//     },
//     {
//         player: "Mark",
//         score: 47
//     }
// ]

// const logBtn = document.getElementById("log-btn")

// logBtn.addEventListener("click", function () {
//     console.log(data[0].score)
// })         

let desc = "Largest countries"
let countries = ["Russia", "Canada", "China", "USA"]

function generateSentence(desc, arr) {
    let startString = `The ${arr.length} ${desc} are `
    const lastIndex = arr.length - 1
    for (let i = 0; i < arr.length; i++) {
        if (i === lastIndex) {
            startString += `and ${arr[i]}.`
        } else {
            startString += `${arr[i]}, `
        }
    }
    return startString
}
const sentence = generateSentence(desc, countries)
console.log(sentence)