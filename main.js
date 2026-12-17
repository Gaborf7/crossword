function newElement(parent, tag, text="", params={}, prepend = false){
    const el = Object.assign(document.createElement(tag), {textContent: text}, params);
    prepend ? parent.prepend(el) : parent.append(el);
    return el;
}

const prompts = [ // only for filling up at beginning!
    {row: 1, col: 1, text: "helloo", sol: "helloo"},
    {row: 1, col: 2, text: "orult", sol: "crazy"},
    {row: 1, col: 3, text: "Hagyma, latinul", sol: "allium"},
    {row: 1, col: 3, text: "Nekem ___.", sol: "nyolc"},
    {row: 1, col: 5, text: "prom", sol: "prom"},
    {row: 3, col: 1, text: "promp", sol: ""},
    {row: 4, col: 1, text: "prompt", sol: ""},
    {row: 5, col: 1, text: "prompts", sol: ""},
    {row: 7, col: 4, text: "jobbra", sol: ""},
    {row: 7, col: 4, text: "lefele", sol: ""},
    {row: 6, col: 5, text: "jobbra", sol: ""},
    {row: 6, col: 5, text: "lefele", sol: ""},

]
const table = document.getElementById("crossword");
const rows = 15, cols = 13, imgrow = 6, imgcol = 7; 
let currentRow, currentBlock;
let matrix = [];
for(let i=0; i<rows; i++){
    currentRow = newElement(table, "tr", undefined);
    matrix.push([]);
    for(let j=0; j<cols; j++){
        matrix[i][j] = {};
        matrix[i][j].content = [];

        if(i<imgrow && j>=imgcol){
            if(i == 0 && j == imgcol){
                newElement(currentRow, "td", undefined, {colSpan: cols-imgcol, rowSpan: imgrow});
            } 
            matrix[i][j].type = "image";
            continue;
        }

        currentBlock = newElement(newElement(currentRow, "td"), "div", undefined, {id: `${i} ${j}`});
        let currentPrompts = [];
        prompts.forEach(prompt => {
            if(prompt.row == i+1 && prompt.col == j+1) currentPrompts.push(prompt);
        })

        for(let p=0; p<currentPrompts.length; p++){
            newElement(currentBlock, "span", currentPrompts[p].text);
            matrix[i][j].content.push({
                prompt: currentPrompts[p].text,
                sol: currentPrompts[p].sol
            })
        } 
        
        if(currentPrompts.length > 0) matrix[i][j].type = "prompt";
        else {
            matrix[i][j].type = "normal";
            // `${i+1}, ${j+1}`;
            matrix[i][j].content = newElement(currentBlock, "input", undefined, {type: "text", maxLength: "1"});
        }
    }
}

function read(dir, start, amount, select=""){
    // string: successful
    // "_HIBA": hit prompt block
    let str = "";
    const err = "_HIBA"
    let i = start[0], j = start[1];
    for(let a=0; a<amount; a++){
        if(matrix.length-1 < i) return err;
        if(matrix[i].length-1 < j) return err;
        if(matrix[i][j].type == "prompt") return err;
        if(matrix[i][j].type == "image") return err;
        else {
            str += matrix[i][j].content.value;
            if(select != "") matrix[i][j].content.parentElement.className = select; 
        }
        (dir == "right") ? j += 1 : i += 1;
    }
    return str;

}
matrix.forEach((row, i) => {
    row.forEach((block, j) => {
        if(block.type == "prompt"){
            if(block.content.length == 1){
                if(i == 0) block.content[0].dir = "down";
                else if(j == 0) block.content[0].dir = "right";
            } else {
                block.content[0].dir = "right";
                block.content[1].dir = "down";
            }
            block.content.forEach(p => {
                p.start = (p.dir == "right") ? [i, j+1] : [i+1, j];
                if(p.sol){
                    if(read(p.dir, p.start, p.sol.length) == "_HIBA"){
                        p.dir = (p.dir == "right") ? "down" : "right";
                    }
                }
            })
        }
    })
})
console.log(matrix);

let clicked = [-1, -1], selectdir = "right";
function select(event, once=false){
    
    Array.from(table.getElementsByTagName("div")).forEach(block => {
        block.classList.remove("selected");
    })

    if(event.target.constructor != HTMLInputElement) return;
    const coords = event.target.parentElement.id.split(" ");
    let i = coords[0], j = coords[1];
    if(clicked[0] == i && clicked[1] == j) {
        selectdir = (selectdir == "right") ? "down" : "right";
    } else selectdir = "right";
    let block = matrix[i][j];
    let fordult = "";
    do{
        if(selectdir == "right"){
            if(j > 0) j--;
            else { 
                if(coords[0] > 0) i = coords[0]-1; 
                fordult += "i"; 
            }
        }
        else {
            if(i > 0) i--;
            else { 
                if(coords[1] > 0) j = coords[1]-1; 
                fordult += "j"; 
            }
        }
        if(fordult.length > 1) {clicked = coords; if(!once) select(event, true); return;}
        block = matrix[i][j];
    } while (block.type != "prompt");
    clicked = coords;

    let p, findstart = [i, j];

    if(fordult.length > 0) findstart = (fordult == "j") ? [i, ++j] : [++i, j];
    else findstart = (selectdir == "right") ? [i, ++j] : [++i, j];
    block.content.forEach(maybeP =>{
        if(maybeP.start[0] == findstart[0] &&
            maybeP.start[1] == findstart[1] && 
            maybeP.dir == selectdir) p = maybeP;
    })
    if(p == undefined) { if(!once) select(event, true); return; } // none of block are good, try other way.
    read(selectdir, p.start, 100, "selected");
}

document.onclick = (e) => select(e);
document.getElementById("check").onclick = checkall;
document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => {
        if(input.value.length == input.maxLength) changefocus(input, "+");
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && input.value === "") {
            changefocus(input, "-");
        }
    });
});

function changefocus(input, operation){
    const coords = input.parentElement.id.split(" ");
    let i = coords[0], j = coords[1];
    let nextinp, search = true;
    do{
        if(operation == "+") (selectdir == "right") ? j++ : i++;
        else if(operation == "-") (selectdir == "right") ? j-- : i--;
        if(!table.querySelector(`[id="${i} ${j}"]`)) return;
        nextinp = table.querySelector(`[id="${i} ${j}"]`).getElementsByTagName("input")[0];
        if(!nextinp) return;
        if(operation == "+") search = (nextinp.value.length == nextinp.maxLength);
        if(operation == "-") search = false;
    } while(search);
    nextinp.focus();
}

function checkall(){
    for(let i=0; i<rows; i++){
        for(let j=0; j<cols; j++){
            if(matrix[i][j].type == "prompt"){
                matrix[i][j].content.forEach(p => {
                    if(!p.sol) {console.log("no solution found."); return;}
                    if(p.sol != read(p.dir, p.start, p.sol.length, "correct"))
                        read(p.dir, p.start, p.sol.length, "incorrect");
                })
            }
        }
    }
}