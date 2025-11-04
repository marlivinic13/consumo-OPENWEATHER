const apiKey = "19349660e914ee67314f7a16c699ca30";

async function pegarDados(event) {
  event.preventDefault();
  
  const cityIn = document.getElementById("inputCidade");
  const cidade = cityIn.value.trim();

  if (!cidade) {
    alert("Digite o nome de uma cidade!");
    return;
  }

  try {
    const resp = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${cidade}&limit=1&appid=${apiKey}`
    );
    const dados = await resp.json();

    if (dados.length === 0) {
      alert("Cidade não encontrada!");
      return;
    }

    const { lat, lon, country, name } = dados[0];
    buscarClima(lat, lon, country, name);
  } catch (err) {
    console.error("Erro ao buscar cidade:", err);
  }
}

async function buscarClima(lat, lon, country, name) {
  try {
    const resp = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pt_br&appid=${apiKey}`
    );
    const dados = await resp.json();

    const temperatura = Math.round(dados.main.temp);
    const tempo = dados.weather[0].description;
    const umidade = dados.main.humidity;
    const vento = dados.wind.speed;
    const iconTempo = dados.weather[0].icon;

    document.getElementById("nomePais").textContent = `${name} - ${country}`;
    document.getElementById("outFlag").innerHTML = `<img src="https://flagsapi.com/${country}/flat/64.png" alt="Bandeira">`;
    document.getElementById("temperatura").textContent = `${temperatura}°C`;
    document.getElementById("tempo").textContent = tempo;
    document.getElementById("iconTempo").innerHTML = `<img src="https://openweathermap.org/img/wn/${iconTempo}@2x.png">`;
    document.getElementById("umidade").textContent = `${umidade}%`;
    document.getElementById("velVento").textContent = `${vento} m/s`;

  } catch (err) {
    console.error("Erro ao buscar clima:", err);
  }
}
