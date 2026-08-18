const btn200 = document.getElementById("btn-200");
const btn404 = document.getElementById("btn-404");
const output = document.getElementById("output");

btn200.addEventListener("click", function () {
  output.innerText =
    "HTTP Status 200: Erfolgreich! Der Server hat die Daten geliefert.";
  output.style.backgroundColor = "#d4edda";
  output.style.color = "#155724";
  console.log("[Informatiker-Console] Request Status: 200 OK");
});

btn404.addEventListener("click", function () {
  output.innerText =
    "HTTP Status 404: Not Found! Die angeforderte Datei existiert nicht.";
  output.style.backgroundColor = "#f8d7da";
  output.style.color = "#721c24";
  console.log("[Informatiker-Console] Request Status: 404 Not Found");
});
