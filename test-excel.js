const exceljs = require('exceljs');
const path = require('path');

async function run() {
    let workbook = new exceljs.Workbook();
    let filepath = path.join(__dirname, 'uploads', '1774607337595-303869678.xlsx');
    await workbook.xlsx.readFile(filepath);
    let worksheet = workbook.worksheets[0];
    console.log("RowCount:", worksheet.rowCount);
    console.log("ActualRowcount (actualRowCount):", worksheet.actualRowCount);
    for (let rowNumber = 1; rowNumber <= Math.min(5, worksheet.rowCount); rowNumber++) {
        const row = worksheet.getRow(rowNumber);
        console.log(`Row ${rowNumber}:`, row.getCell(1).value, row.getCell(2).value);
    }
}
run().catch(console.error);
