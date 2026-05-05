// HTML Editor
var htmlEditor = ace.edit("htmlEditor");
htmlEditor.setTheme("ace/theme/monokai");
htmlEditor.session.setMode("ace/mode/html");

// CSS Editor
var cssEditor = ace.edit("cssEditor");
cssEditor.setTheme("ace/theme/monokai");
cssEditor.session.setMode("ace/mode/css");

// JS Editor
var jsEditor = ace.edit("jsEditor");
jsEditor.setTheme("ace/theme/monokai");
jsEditor.session.setMode("ace/mode/javascript");

// Default code
htmlEditor.setValue(`<h1>Hello World</h1>`);
cssEditor.setValue(`h1{color:red;}`);
jsEditor.setValue(`console.log("Hello JS");`);

// Run code
function runCode() {
  let html = htmlEditor.getValue();
  let css = "<style>" + cssEditor.getValue() + "</style>";
  let js = "<script>" + jsEditor.getValue() + "<\/script>";

  let output = document.getElementById("output");

  output.srcdoc = html + css + js;
}
