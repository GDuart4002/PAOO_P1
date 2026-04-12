const axios = require('axios')

function consultarCoordenadas(cidade) {
  const baseURL = 'https://geocoding-api.open-meteo.com/v1/search'
  const url = `${baseURL}?name=${cidade}&count=1&language=pt&format=json`

  return axios.get(url)
    .then(res => {
      const resultado = res.data.results[0]
      console.log(`Cidade: ${resultado.name}`)
      console.log(`Latitude: ${resultado.latitude}`)
      console.log(`Longitude: ${resultado.longitude}`)
      return resultado
    })
    .catch(erro => {
      console.log(`Erro ao buscar coordenadas: ${erro}`)
    })
}

async function consultarCondicoes(lat, lon) {
  const baseURL = 'https://api.open-meteo.com/v1/forecast'
  const url = `${baseURL}?latitude=${lat}&longitude=${lon}&current_weather=true`

  try {
    const res = await axios.get(url)
    const dados = res.data.current_weather

    console.log(`Temperatura atual: ${dados.temperature} °C`)
    console.log(`Sensação térmica: ${dados.apparent_temperature} °C`)
    console.log(`Velocidade do vento: ${dados.windspeed} km/h`)

    return dados
  } catch (erro) {
    console.log(`Erro ao buscar condições: ${erro}`)
  }
}

function executar(cidade) {
  consultarCoordenadas(cidade)
    .then(async coordenadas => {
      if (!coordenadas) return
      await consultarCondicoes(coordenadas.latitude, coordenadas.longitude)
    })
    .catch(erro => console.log(`Erro geral: ${erro}`))
}

executar('Xique-Xique')
