function generateTable() {
    const rows = document.getElementById('rows').value;
    const cols = document.getElementById('cols').value;
    const tableContainer = document.getElementById('table-container');

    // Kosongkan kontainer sebelum membuat tabel baru
    tableContainer.innerHTML = '';

    // Validasi input
    if (rows <= 0 || cols <= 0) {
        alert('Jumlah baris dan kolom harus lebih dari 0.');
        return;
    }

    // Buat elemen tabel
    const table = document.createElement('table');
    const tbody = document.createElement('tbody');
    
    // Buat sel header jika jumlah baris > 0
    const headerRow = document.createElement('tr');
    for (let j = 0; j < cols; j++) {
        const headerCell = document.createElement('th');
        headerCell.textContent = `Kolom ${j + 1}`;
        headerRow.appendChild(headerCell);
    }
    // Tambahkan header ke tabel
    table.appendChild(headerRow);

    // Buat baris dan sel untuk data
    for (let i = 0; i < rows; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < cols; j++) {
            const cell = document.createElement('td');
            cell.textContent = `Baris ${i + 1}, Kolom ${j + 1}`;
            row.appendChild(cell);
        }
        tbody.appendChild(row);
    }

    // Tambahkan tbody ke tabel dan tabel ke kontainer
    table.appendChild(tbody);
    tableContainer.appendChild(table);
}