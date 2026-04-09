const axios = require('axios')

function consultarCoordenadas(cidade) {
  const baseURL = 'https://geocoding-api.open-meteo.com/v1/search'
  const count = 1
  const language = 'pt'
  const format = 'json'

  const url = `${baseURL}?name=${cidade}&count=${count}&language=${language}&format=${format}`

  axios.get(url)
    .then(res => {
      const resultado = res.data.results[0]
      console.log(`Cidade: ${resultado.name}`)
      console.log(`Latitude: ${resultado.latitude}`)
      console.log(`Longitude: ${resultado.longitude}`)
      return resultado
    })
    .catch(erro => {
      console.log(`Erro: ${erro}`)
    })
}

consultarCoordenadas('Xique-Xique')
