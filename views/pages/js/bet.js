// Made 9-8-25
// Variables
var names = ["Jack", "Ellie", "Barry", "Khloe", "Fignewtons", "Hades", "Suki", "Rugsey", "Jody"]
var amount = 20000
var selected_name = "AHHHH"
var making_selection = false

// Divs
const nameList = document.getElementById("name_list")
const leftSide = document.getElementById("left_side")
const rightSide = document.getElementById("right_side")

const bet_left = document.getElementById("bet_left")
const bet_right = document.getElementById("bet_right")

const left_bets = document.getElementById("left_bets")
const right_bets = document.getElementById("right_bets")
// adds the Player to the side of the bet
function add_player_bet(name, side) {
    // resets the borders
    bet_left.className = "bet_sec"
    bet_right.className = "bet_sec"

    // Adds the bet
    console.log(name, side)
    let user_div = document.createElement("div")
    let bet_name = document.createElement("div")
    let bet_amount = document.createElement("div")
    // Classes
    user_div.className = "bet_user"
    bet_name.className = "better_name better"
    bet_amount.className = "better_amount better"

    // Text
    bet_name.textContent = selected_name
    bet_amount.textContent = `$${amount}`

    // Appending
    user_div.appendChild(bet_name)
    user_div.appendChild(bet_amount)

    // Checks the side to put the user_div to 
    if (side == "left") {
        left_bets.appendChild(user_div)
    } else {
        right_bets.appendChild(user_div)
    }
    // Resets variables
    selected_name = "AHHHH"
    making_selection = false
}

function add_left() {
    add_player_bet(selected_name, "left")
    bet_left.removeEventListener("click",add_left)
    bet_right.removeEventListener("click", add_right)
}

function add_right() {
    add_player_bet(selected_name, "right")
    bet_left.removeEventListener("click",add_left)
    bet_right.removeEventListener("click",add_right)
}

// Activates the selection process
function activate_selection(selected) {
    console.log(selected)
    selected_name = selected
    // Highlights them
    bet_left.className = "bet_sec selection"
    bet_right.className = "bet_sec selection"

    // Interactive bets
    bet_left.addEventListener("click", add_left)
    bet_right.addEventListener("click", add_right)
}

// Loads the names in the player names
function loadNames() {
    for (var i=0; i < names.length; i++) {
        let box = document.createElement("div") // player box div
        let p_name = document.createElement("div") // player name div

        // Sets the class names
        box.className = "player_box"
        p_name.className = "player_name"
        
        // Sets the players name
        p_name.textContent = names[i]

        // Combines the div together
        box.appendChild(p_name)
        box.addEventListener("click", function add() {
            if (making_selection == true) {return}
            making_selection = true
            activate_selection(box.children[0].textContent)
            box.removeEventListener("click", add)
            box.remove()
        })

        nameList.appendChild(box)        
    }
}

window.onload = loadNames