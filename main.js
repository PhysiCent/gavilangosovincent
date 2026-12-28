let rows = 2;
let cols = 3;
for (let i = 0; i < rows; i++) {
    let line = "";
    for (let j = 1; j <= cols; j++) {
        line += j + " ";
    }
    console.log(line);
}