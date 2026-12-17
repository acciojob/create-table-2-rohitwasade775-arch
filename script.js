function createTable() {
    //Write your code here
      const table = document.getElementById("myTable");

    // Ask number of rows
    const rn = prompt("Input number of rows");

    // Ask number of columns
    const cn = prompt("Input number of columns");

    // Check invalid input
    if (rn === null || cn === null || rn.trim() === "" || cn.trim() === "" ||
        !Number.isInteger(Number(rn)) || !Number.isInteger(Number(cn))) {
        return;
    }

    // Convert into numbers
    const rows = Number(rn);
    const cols = Number(cn);

    // Check zero or negative values
    if (rows <= 0 || cols <= 0) {
        alert("Please enter positive numbers");
        return;
    }

    // Clear previous table
    table.innerHTML = "";

    // Create rows and columns
    for (let i = 0; i < rows; i++) {

        const row = table.insertRow();

        for (let j = 0; j < cols; j++) {

            const cell = row.insertCell();

            cell.textContent = "Row-" + i + " Column-" + j;

        }
    }
}
