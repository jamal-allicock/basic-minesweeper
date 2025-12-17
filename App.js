const board_size = 9;
let game_state_failed = false;

const create_empty_board = () => {
    let game_board=[];

    for (i=0;i<board_size;i++) {
            let new_row = [];
            for (n=0;n<board_size;n++) {
                new_row.push([0]);
            };
            game_board.push(new_row);
        }
        return game_board;
}

let game_board=create_empty_board();

const return_point_id = (point) => {
    return `${point[0]}-${point[1]}-button`;
}

const create_surrounding_array = (point) => {
    row=point[0];
    col=point[1];
    return [[row-1,col-1], [row-1,col], [row-1,col+1], [row,col-1],
        [row,col+1], [row+1,col-1], [row+1,col], [row+1,col+1]];
}

const click_mine = () => {
    document.getElementById("reset_board").innerHTML="&#128565";
    // Add a feature to lock the board when ready
    game_state_failed = true;
}

const reveal_surrounding_cells = (point) => {
    let point_id = return_point_id(point);

    if (game_state_failed == true) {return -1;}
    if (document.getElementById(point_id).classList.contains("unsafe_cell")) {return -1;}

    let row=point[0];
    let col=point[1];
    let surrounding_cells = create_surrounding_array(point);

    if (document.getElementById(return_point_id(point)).classList.contains("border_cell")) {
        console.log(game_board[point[0],point[1]]);
        console.log(game_board[point[0]][point[1]])
;        document.getElementById(return_point_id(point)).innerHTML = game_board[point[0],point[1]];
        return -1;}
    if (document.getElementById(`${row}-${col}-button`).innerHTML == "R") {return -1;}
    else {
        document.getElementById(`${row}-${col}-button`).innerHTML = "R";
    }

    for (let cell of surrounding_cells) {
        let el = document.getElementById(return_point_id(cell));
        if (el && el.classList.contains("border_cell")) {
            el.innerHTML=game_board[cell[0],cell[1]];
            continue;
        }
        else {
            try {
                reveal_surrounding_cells(cell);
            }
            catch (classList) { 
            }
        }
    }
}

const count_num_mines = (point) => {
    if (game_state_failed == true) {
        return -1;
    }

    let num_mines = 0;
    row=point[0];
    col=point[1];
    point_id=return_point_id(point);

    let surrounding_cells=create_surrounding_array(point);

    // If cell is mine cancel
    if (document.getElementById(point_id).classList.contains("unsafe_cell")) {
        return -1;
    }

    let surrounding_cells_ids = [];

    for (let cell of surrounding_cells) {
        surrounding_cells_ids.push(`${cell[0]}-${cell[1]}-button`);
    }

    for (let cell of surrounding_cells_ids) {
        // If point is off the board (edge cell) then skip
        try {
            if (document.getElementById(cell).classList.contains("unsafe_cell")){
                num_mines++;
            }
        }
        catch (classList) {
        }
    }
    // Change number in cell
    if (num_mines > 0) {
        document.getElementById(point_id).className = "border_cell";
    }
    //document.getElementById(point_id).className = "border_cell";
    document.getElementById(point_id).addEventListener("click", () => reveal_surrounding_cells(point));
    if (num_mines == 0){
        //document.getElementById(point_id).innerHTML = String(num_mines);
    }
    else{
        game_board[point[0],point[1]]=num_mines;
        //document.getElementById(point_id).innerHTML = String(num_mines);
    }

}

const count_all_cells = () => {
    for (i=0;i<9;i++){
        for (n=0;n<9;n++){
            count_num_mines([i,n]);
        }
    }
}

const reset_board = () => {
    // Set first mine
    game_state_failed=false;
    document.getElementById("reset_board").innerHTML="&#128515";

    for (i=0; i<9; i++) {
        for (n=0; n<9; n++) {
            document.getElementById(return_point_id([i,n])).style.color="black";
            document.getElementById(return_point_id([i,n])).innerHTML="X";

            // Reset all cells to "empty_cell" class
            document.getElementById(return_point_id([i,n])).className="empty_cell";
            document.getElementById(return_point_id([i,n])).removeEventListener("click", click_mine);    
        }
    }
    game_board=create_empty_board(); 
    let rand1 = [Math.floor(Math.random()*(9)),
        Math.floor(Math.random()*(9))]

    // Set second mine
    let rand2 = [Math.floor(Math.random()*(9)),
        Math.floor(Math.random()*(4))]
    
    /* 
    If both mines have the same co-ordinates,
    keep creating mines until they do not match   
    */
    while (JSON.stringify(rand1) == JSON.stringify(rand2)) {
        rand1 = [Math.floor(Math.random()*(9)),
        Math.floor(Math.random()*(9))];
        rand2 = [Math.floor(Math.random()*(9)),
        Math.floor(Math.random()*(9))];
    }
    // Display the mine locations
    game_board[rand1[0], rand1[1]]=-1;
    game_board[rand2[0], rand2[1]]=-1;


    // Store both mine buttons
    mine_button_1 = document.getElementById(String(rand1[0]) +
        "-" + String(rand1[1]) + "-" + "button");
    mine_button_2 = document.getElementById(String(rand2[0]) +
        "-" + String(rand2[1]) + "-" + "button");

    mine_button_1.className="unsafe_cell";
    mine_button_2.className="unsafe_cell";


    all_mines=document.getElementsByClassName("unsafe_cell")

    // Denote all mines as red, listens to buttons
    for (let cell of all_mines) {
        //cell.style.color = "red";
        cell.addEventListener("click", click_mine);
    }
    count_all_cells();
}


document.getElementById("reset_board").addEventListener("click", reset_board);

//document.getElementById("count_button").addEventListener("click",count_all_cells);



// 1) count_num_mines(point): counts number of mines around the input cell, then changes the number in the button
// 2) reset_board(): resets the game state
// 3) count_all_cells(): counts all of the cells in the board, will be skipped if is a mine
