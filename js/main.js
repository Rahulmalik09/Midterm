// Square calculation
(function () {
  const input = document.getElementById("numberInput");
  const result = document.getElementById("result");
  const enterBtn = document.getElementById("enterBtn");
  const year = document.getElementById("year");

  function compute() {
    const raw = input.value.trim();
    if (raw === "" || isNaN(Number(raw))) {
      result.textContent = "Please enter a valid number.";
      return;
    }
    const num = Number(raw);
    const sq = num * num;
    result.textContent = `${num} squared is ${sq}.`;
  }

  enterBtn.addEventListener("click", compute);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") compute(); });
  year.textContent = new Date().getFullYear();
})();
