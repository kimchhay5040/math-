// Run once on load to create the default 3x4 grid
window.onload = generateGrid;

function generateGrid() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    const container = document.getElementById('matrix-input');
    
    // Clear previous grid
    container.innerHTML = '';
    
    // Set the CSS Grid columns dynamically based on user input
    container.style.gridTemplateColumns = `repeat(${cols}, auto)`;

    // Create input fields for the matrix
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let input = document.createElement('input');
            input.type = 'number';
            input.className = 'matrix-input-cell';
            input.id = `cell-${r}-${c}`;
            input.value = 0; // Default value
            container.appendChild(input);
        }
    }

    // Show the calculate button and hide previous results
    document.getElementById('calculate-btn').style.display = 'inline-block';
    document.getElementById('result-section').style.display = 'none';
}

function processMatrix() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    let matrix = [];

    // Extract values from the HTML inputs
    for (let r = 0; r < rows; r++) {
        let currentRow = [];
        for (let c = 0; c < cols; c++) {
            let val = parseFloat(document.getElementById(`cell-${r}-${c}`).value) || 0;
            currentRow.push(val);
        }
        matrix.push(currentRow);
    }

    // Calculate RREF
    let rrefMatrix = calculateRREF(matrix, rows, cols);

    // Display the result
    displayResult(rrefMatrix, rows, cols);
}

function calculateRREF(matrix, rows, cols) {
    let m = matrix.map(row => [...row]); // Copy matrix
    let lead = 0;

    for (let r = 0; r < rows; r++) {
        if (cols <= lead) return m;
        
        let i = r;
        while (m[i][lead] === 0) {
            i++;
            if (rows === i) {
                i = r;
                lead++;
                if (cols === lead) return m;
            }
        }

        // Swap rows
        let temp = m[i];
        m[i] = m[r];
        m[r] = temp;

        // Scale pivot to 1
        let pivotVal = m[r][lead];
        for (let j = 0; j < cols; j++) {
            m[r][j] /= pivotVal;
        }

        // Eliminate other rows
        for (let i = 0; i < rows; i++) {
            if (i !== r) {
                let factor = m[i][lead];
                for (let j = 0; j < cols; j++) {
                    m[i][j] -= factor * m[r][j];
                }
            }
        }
        lead++;
    }

    // Clean up floating-point errors (e.g., 0.0000000000001 -> 0)
    return m.map(row => 
        row.map(val => Math.abs(val) < 1e-10 ? 0 : parseFloat(val.toFixed(4)))
    );
}

function displayResult(matrix, rows, cols) {
    const resultContainer = document.getElementById('matrix-result');
    resultContainer.innerHTML = '';
    resultContainer.style.gridTemplateColumns = `repeat(${cols}, auto)`;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let div = document.createElement('div');
            div.className = 'matrix-result-cell';
            div.innerText = matrix[r][c];
            resultContainer.appendChild(div);
        }
    }

    document.getElementById('result-section').style.display = 'block';
}