

// const imgs = [
//     "images/blue.jpg",
//     "images/red-orange.jpg",
//     "images/yellow.jpg"
// ]

// const container = document.getElementById("container")

// function renderImages() {
//     for (let i = 0; i < imgs.length; i++) {
//         container.innerHTML += `<img class="team-img" src="${imgs[i]}">`
//     }
// }

// renderImages()


// TERNARY OPERATOR - can be used to replace if/else statements
// const playerGuess = 6
// const correctAnswer = 6


// const message = playerGuess === correctAnswer 
// ? 'Just right!'
// : playerGuess > correctAnswer 
// ? 'Wrong! Too high!'
// : 'Wrong! Too low!'

// console.log(message)


// // SWITCH STATEMENT

// // * Price list
// // - COffee $2
// // - Sandwiches $5
// // - Salads $4
// // - Lemonade $1

// function selectItem(item) {
//     let price = 0

//     switch(item) {
//         case "coffee":
//             price = 2
//             break
//         case "sandwich":
//             price = 5
//             break
//         case "salad":
//             price = 4
//             break
//         case "lemonade":
//             price = 1
//             break
//         default:
//             return "Sorry, we don't have that item."
//     }

//     return `You selected ${item} and the price is $${price}`
// }

// console.log(selectItem("biscuit"))


// OBJECT DESTRUCTURING - enables us to extract properties from objects and assign them to variables

// const favouriteFilm = {
//     title: "The Dark Knight",
//     director: "Christopher Nolan",
//     year: 2008,
//     genre: "Action"
// }

// const { title, director, year, genre } = favouriteFilm

// console.log(`My favourite film is ${title}, directed by ${director} in ${year}. It is a ${genre} film.`)


//SETTIMEOUT WITH PARAMETERS

// function displayTrafficLight(light) {
//     console.log(light)
// }

// setTimeout(displayTrafficLight, 4000, '🟢')

// setTimeout(() => displayTrafficLight('🟡'), 2000)
// displayTrafficLight('🔴')

function logAnswer(answer, points) {
    console.log(`The answer is ${answer} of course! If you got that right, give yourself ${points} points.`)
}
console.log('What is the capital of France?')
setTimeout(logAnswer, 3000, 'Paris', 10)