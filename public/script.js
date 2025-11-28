async function generate(mode) {
  const input = document.getElementById("input").value;
  const length = document.getElementById("length").value;
  const output = document.getElementById("output");

  output.innerText = "⚡ 빠르게 처리 중... (1~3초)";
  
  const response = await fetch("/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userInput: input, mode, length })
  });

  const data = await response.json();
  output.innerText = data.result;

  // 자동 스크롤
  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
}

function copyOutput() {
  const text = document.getElementById("output").innerText;
  navigator.clipboard.writeText(text);
  alert("복사 완료!");
}
