//fetching from data.json
//parse it to data 
//loop throught my data.json to get the cards created via inner html

let container = document.getElementById("container");

async function getData() {
    let response = await fetch('./data.json');
    let data = await response.json();
    slicedData=data.slice(0,20)

    slicedData.forEach(item => {
        let card = document.createElement('div');
        card.className = "country";

        card.innerHTML = `
        <div class="parent">
            <div class="one">
                <img src="${item.flags.svg}" alt="">
                <h1>${item.name}</h1>

                <p><b>Population:</b> ${item.population}</p>
                <p><b>Region:</b> ${item.region}</p>
                <p><b>Capital:</b> ${item.capital}</p>
            </div>
        </div>
        `;

        container.append(card);
    });
}

getData();
