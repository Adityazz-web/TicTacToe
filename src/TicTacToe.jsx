import React, {useRef, useState} from "react";
import Circle from "./assets/Circle.jpeg"; // O image
import cross from "./assets/cross.jpeg";   // X image
import "./TicTacToe.css";

// Game board state (9 cells, initially empty)
let data = ["", "", "", "", "" , "","","", ""];

const TicTacToe = () => {

    // count → keeps track of turn (even = X, odd = O)
    const [count, setCount] = useState(0);

    // lock → true when someone wins (no further moves allowed)
    const [lock, setLock] = useState(false);

    // reference to title (to update winner message)
    const titleRef = useRef(null);   // useRef is a React hook that gives you a way
                                     //  to keep a mutable reference (an object that doesn’t cause re-render when it changes).

    // references for each box (so we can update HTML directly)
    let box1 = useRef(null);
    let box2 = useRef(null);
    let box3 = useRef(null);
    let box4 = useRef(null);
    let box5 = useRef(null);
    let box6 = useRef(null);
    let box7 = useRef(null);
    let box8 = useRef(null);
    let box9 = useRef(null);

    // store all boxes in an array (useful for resetting later)
    let box_array = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

    // Function: Handles a player move
    const toggle = (e,num) =>{
        // Prevent move if game is locked OR cell is already filled
        if (lock || data[num] !== "") return; 

        // If turn is even → X plays
        if(count%2===0){
            e.target.innerHTML = `<img src='${cross}' >` // show X image
            data[num] = "x"; // update backend array
            setCount(prev => prev + 1); // increase turn count
        }
        // If turn is odd → O plays
        else{
            e.target.innerHTML = `<img src='${Circle}'>` // show O image
            data[num] = "o"; // update backend array
            setCount(prev => prev + 1); // increase turn count
        }
        // After every move, check if someone won
        checkWin();
    }

    // Function: Checks all possible winning conditions
    const checkWin = () => {
        if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
            won(data[2]);
        } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
            won(data[5]);
        } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
            won(data[8]);
        } else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
            won(data[6]);
        } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
            won(data[7]);
        } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
            won(data[8]);
        } else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
            won(data[8]);
        } else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
            won(data[6]);
        }
    };

    // Function: Runs when a player wins
    const won = (winner) =>{
        setLock(true); // lock the game (no further moves)

        // Update title with winner message
        if(winner === "x"){
            titleRef.current.innerHTML = `Congratulation🎉 : <img src = '${cross}'>`
        }else{
            titleRef.current.innerHTML = `Congratulation🎉 : <img src = '${Circle}'>`
        }
    }

    // Function: Resets the game
    const reset = () =>{
        setLock(false); // unlock game
        setCount(0);    // reset turn counter
        data = ["", "", "", "", "", "", "", "", ""]; // clear board state

        // Reset title text
        titleRef.current.innerHTML =  `Tic Tac Toe Game in <span>React</span>`;

        // Clear all boxes on the board
        box_array.forEach((e) => {
            e.current.innerHTML ="";
        });
    }

    // JSX: The game layout
    return (
        <div className="container">
            {/* Game title */}
            <h1 className="title" ref={titleRef}>Tic Tac Toe Game in <span>React</span> </h1>

            {/* Game board with 9 clickable boxes */}
            <div className="board">
                <div className="row1">
                    <div className="boxes" ref={box1} onClick={(e) => {toggle(e,0)}}></div>
                    <div className="boxes" ref={box2} onClick={(e) => {toggle(e,1)}}></div>
                    <div className="boxes" ref={box3} onClick={(e) => {toggle(e,2)}}></div>
                </div>
                <div className="row2">
                    <div className="boxes" ref={box4} onClick={(e) => {toggle(e,3)}}></div>
                    <div className="boxes" ref={box5} onClick={(e) => {toggle(e,4)}}></div>
                    <div className="boxes" ref={box6} onClick={(e) => {toggle(e,5)}}></div>
                </div>
                <div className="row3">
                    <div className="boxes" ref={box7} onClick={(e) => {toggle(e,6)}}></div>
                    <div className="boxes" ref={box8} onClick={(e) => {toggle(e,7)}}></div>
                    <div className="boxes" ref={box9} onClick={(e) => {toggle(e,8)}}></div>
                </div>
            </div>

            {/* Reset button */}
            <div>
                <button onClick={() =>{reset()}} className="reset">Reset</button>
            </div>
        </div>
    );
}

export default TicTacToe;
