function doPost(e){
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([
    new Date(),
    e.parameter.name,
    e.parameter.phone,
    e.parameter.message
  ]);
  return ContentService.createTextOutput("Success");
}
