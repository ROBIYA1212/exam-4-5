const btn = document.getElementById("btn");
const info = document.getElementById("info");

const getCatFact = () => {
    fetch("https://catfact.ninja/fact")
        .then((response) => response.json())
        .then((data) => {
            fact.textContent = data.fact;
        })
        .catch((error) => {
            fact.textContent = "Произошла ошибка.";
            console.log(error);
        });
};

btn.addEventListener("click", getCatFact);

getCatFact();