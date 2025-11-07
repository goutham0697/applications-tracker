import * as XLSX from "xlsx";

export function exportToExcel(data, user) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Applications");
  XLSX.writeFile(workbook, `${user}_applications.xlsx`);
}
