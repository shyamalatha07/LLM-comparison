async function compare(){
    const prompt = document.getElementById("prompt").ariaValueMax;

    const response = await fetch("https://127.0.01:8000/compare",{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body:JSON.stringify({prompt})

});

const data = await response.json();

document.getElementById("openai").innerText = data.OpenAI;
document.getElementById("claude").innerText = data.claude;
document.getElementById("Gemini").innerText = data.Gemini;
}