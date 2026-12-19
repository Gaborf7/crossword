function newElement(parent, tag, text="", params={}, prepend = false){
    const el = Object.assign(document.createElement(tag), {textContent: text}, params);
    prepend ? parent.prepend(el) : parent.append(el);
    return el;
}

const prompts = [ // only for filling up at beginning!
    {row: 1, col: 2, text: "A megfejtés", sol: "nézdottisegy"},
    {row: 14, col: 1, text: "Megfejtés folytatódik ==>", sol: "légyszelídítő"},
    /* {row: 14, col: 2, text: "L", sol: "égyszelídítő"}, */
    {row: 1, col: 1, text: "A Pasaréti Palló Imre ___.", sol: "énekkar"},
    {row: 1, col: 3, text: "Ez a Gabó 70x7 széket is ___?!", sol: "elbír"},
    {row: 1, col: 4, text: "Akta közepe!", sol: "kt"},
    {row: 1, col: 5, text: "Érik a tészta!", sol: "kel"},
    {row: 1, col: 6, text: "___ Anti, hangya-szuperhős", sol: "atom"},
    {row: 1, col: 7, text: "Vörös", sol: "rőt"},
    {row: 3, col: 1, text: 'Jézus fényének jellemzője (énekből)', sol: "éltető"},
    {row: 4, col: 1, text: "Például, röviden (auf Deutsch)", sol: "zb"},
    {row: 5, col: 1, text: "Kitüntetés", sol: "díj"},
    {row: 6, col: 1, text: "Lop, csen", sol: "oroz"},
    {row: 7, col: 1, text: "Német tea, kiejtve!", sol: "t"},
    {row: 8, col: 1, text: "Az idő jele", sol: "t"},
    {row: 8, col: 1, text: "Ez nincs adventben", sol: "diéta"},
    {row: 10, col: 1, text: "Néma Sarah!", sol: "srh"},
    {row: 10, col: 1, text: "Érte időzött", sol: "bevárta"},
    {row: 12, col: 1, text: "Genezis kezdete!", sol: "gen"},
    {row: 13, col: 1, text: "Ipszilon", sol: "y"},
    {row: 12, col: 5, text: "Ügynök, üzleti megbízott", sol: "ágens"},
    {row: 12, col: 5, text: "Kétjegyű betű", sol: "ny"},
    {row: 4, col: 4, text: "Ábrahám unokaöccse, angolul", sol: "lot"},
    {row: 4, col: 4, text: "Best ifi", sol: "jonathán"},
    {row: 7, col: 3, text: "Kenu-felszerelés", sol: "napsapka"},
    {row: 7, col: 12, text: "Ábécénk kezdete", sol: "aá"},
    {row: 7, col: 12, text: "Fogyasztja az ételt", sol: "eszi"},
    {row: 8, col: 3, text: "Hagyma, latinul", sol: "allium"},
    {row: 8, col: 3, text: "(Vkinek az) indoka", sol: "érve"},
    {row: 8, col: 10, text: "Ébreszt", sol: "kelt"},
    {row: 8, col: 10, text: "Füzes-abony centruma!", sol: "sa"},
    {row: 5, col: 5, text: "Fordított W", sol: "m"},
    {row: 5, col: 5, text: "Biciklitúra megyéje", sol: "zala"},
    {row: 10, col: 5, text: "Víz-fogyasztó", sol: "elapasztó"},
    {row: 6, col: 6, text: "Például, röviden (auf Ungarisch)", sol: "pl"},
    {row: 5, col: 7, text: "___ kuckó, KEDVENC helyed 😆", sol: "csillag"},
    {row: 13, col: 7, text: "Szónokol, régiesen", sol: "perorál"},
    {row: 13, col: 7, text: "Zorro jele", sol: "z"},
    {row: 13, col: 4, text: "Új-Zéland autójele", sol: "nz"},
    {row: 13, col: 4, text: "E rejtvény készítője", sol: "g"},
    {row: 13, col: 3, text: "Kérdő-szócska, régiesen", sol: "é"},
    {row: 6, col: 8, text: "Csontos Domonkos ezt farmolja", sol: "aura"},
    {row: 11, col: 8, text: "Határozott névelő", sol: "a"},
    {row: 11, col: 8, text: "A máj termeli", sol: "epe"},
    {row: 11, col: 10, text: "___ Lanka, ázsiai ország", sol: "srí"},
    {row: 6, col: 9, text: "Prométium vegyjele", sol: "pm"},
    {row: 9, col: 6, text: "Álruhában van!", sol: "lr"},
    {row: 9, col: 6, text: "Szint, emelet", sol: "etázs"},
    {row: 9, col: 9, text: "Leskelődik, fürkész", sol: "sasol"},
    {row: 9, col: 9, text: "Előregyártott elem, lap", sol: "panel"},
    {row: 6, col: 10, text: "Zöld ___", sol: "kakas"},
    {row: 6, col: 10, text: "Oké, flegmán", sol: "k"},
    {row: 6, col: 12, text: "Lásd: 1Kir 7,1 (RÚF)", sol: "palotáját"},
    {row: 11, col: 11, text: "Ezt mondja a szamár", sol: "iá"},
    {row: 12, col: 11, text: "Álmod vége!", sol: "od"},
    {row: 12, col: 12, text: "Ez komoly?!", sol: "jé"},
    {row: 12, col: 12, text: "Sír", sol: "rí"},
    {row: 6, col: 14, text: "Diago-nális", sol: "átló"},
    {row: 11, col: 14, text: "Lélegző", sol: "élő"},
    

]
const table = document.getElementById("crossword");
const rows = 14, cols = 14, imgrow = 5, imgcol = 7, imgsrc = "./kep.jpg";



function inImg(i, j){
    if(i<imgrow && j>=imgcol) return true;
    return false;
};


let currentRow, currentBlock;
let matrix = [];
for(let i=0; i<rows; i++){
    currentRow = newElement(table, "tr", undefined);
    matrix.push([]);
    for(let j=0; j<cols; j++){
        matrix[i][j] = {};
        matrix[i][j].content = [];

        if(inImg(i, j)){
            if(i == 0 && j == imgcol){
                let imgtd = newElement(currentRow, "td", undefined, {colSpan: cols-imgcol, rowSpan: imgrow});
                newElement(newElement(imgtd, "div"), "img", undefined, {src: imgsrc});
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
            if(i == 13 && j == 1){
                matrix[i][j].content = newElement(currentBlock, "input", undefined, {type: "text", maxLength: "1", value: "l", readonly: "true"});
            }
            else matrix[i][j].content = newElement(currentBlock, "input", undefined, {type: "text", maxLength: "1"});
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

        str += matrix[i][j].content.value;
        if(select != "") matrix[i][j].content.parentElement.className = select; 
        (dir == "right") ? j++ : i++;
    }
    return str.toLowerCase();

}
matrix.forEach((row, i) => {
    row.forEach((block, j) => {
        if(block.type == "prompt"){
            if(block.content.length == 1){
                if(i == 0) block.content[0].dir = "down";
                else if(j == 0) block.content[0].dir = "right";
                else {
                    if(read("right", [i, j+1], block.content[0].sol.length) != "_HIBA")
                        block.content[0].dir = "right";
                    else if(read("down", [i+1, j], block.content[0].sol.length) != "_HIBA")
                        block.content[0].dir = "down";
                    else { // mindket iranyban hibas | ezek az iranyok a startjukat fogjak meghatarozni, utana pont a forditottjuk lesz a vegso iranyuk
                        if(matrix[i+1][j].content[0].type != "prompt") block.content[0].dir = "right";
                        else if(row[j+1].content[0].type != "prompt") block.content[0].dir = "down";
                        else console.log("ERROR: Could not find starting block!");
                    }
                }
            } else {
                block.content[0].dir = "right";
                block.content[1].dir = "down";
            }
            block.content.forEach(p => {
                let imgname = p.dir;
                p.start = (p.dir == "right") ? [i, j+1] : [i+1, j];
                if(p.sol){ // ez csak első sor/oszlopnál lehetséges...
                    if(read(p.dir, p.start, p.sol.length) == "_HIBA"){
                        p.dir = (p.dir == "right") ? "down" : "right";
                        imgname += p.dir;
                    }
                }
                const startBlock = table.querySelector(`[id="${p.start[0]} ${p.start[1]}"]`);
                startBlock.style.backgroundImage = (startBlock.style.backgroundImage) ?  "url('both.png')" : `url('${imgname}.png')`;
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
    } // else selectdir = "right";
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
            if(i > 0 && !inImg(i-1, j)) i--;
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