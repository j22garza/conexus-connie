const axios = require('axios');
const cheerio = require('cheerio');
// so this is a generalized function its just for getting things from the system of systhemis
async function PostSisthemis(formData) {
  return await axios.post('https://www.sisthemis.mx/wssisthemisonline/fbrequest',
    formData,
    {
      headers: {
        'Accept': '*/*',
        'Accept-Encoding': 'gzip, deflate, br, zstd',
        'Accept-Language': 'es-419,es;q=0.5',
        'Connection': 'keep-alive',
        'Content-Type': 'application/x-www-form-urlencoded',
        'Cookie': 'PHPSESSID=6sus0d34pq201ica8av484s6rk',  // Cambia el valor del PHPSESSID si es dinámico
        'Host': 'www.sisthemis.mx',
        'Origin': 'https://www.sisthemis.mx',
        'Referer': 'https://www.sisthemis.mx/online/index.php',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-GPC': '1',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Brave";v="129", "Not=A?Brand";v="8", "Chromium";v="129"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"'
      }
    }).then(response => response.data)
}
//this will get the year and the nodeLevel(its important for searching and getting other stuff)
async function GetTodayUpInfo() {
  const formData = "action=getDBUpdatesInfo"
  const response = await PostSisthemis(formData)
  let nodeLevel = response.data.mes
  return {
    nodeLevel: nodeLevel, anio: response.data.anio
  }
}
// this its useful when generating new values
async function GetDB() {
  const formData = "action=getConfig"
  const response = await PostSisthemis(formData)
  console.log(response.data.paths.db_actualizaciones)
  return (response.data.paths.db_actualizaciones)
}
// this will get the news from sisthemis
async function GetNews(formData) {
  const response = await PostSisthemis(formData)
  const data = response.data;

  if (!data) { return }
  const $ = cheerio.load(data);

  const resultList = [];

  $('tr.noticia_columna').each((_, element) => {

    const groupedLists = {}; // Inicializar un objeto para cada fila

    const secondTd = $(element).find('td').eq(1);

    // Seleccionar los encabezados y las listas dentro del segundo <td>
    secondTd.find('p').each((i, pElement) => {
      const heading = $(pElement).text().trim().toLowerCase(); // Extraer el encabezado
      const listItems = $(pElement).next('ul').find('li').map((i, liElement) => $(liElement).text()).get(); // Extraer los elementos de la lista

      // Si ya existe el encabezado en el objeto, añade más elementos, si no, crea una nueva lista
      if (groupedLists[heading]) {
        groupedLists[heading].push(...listItems);
      } else {
        groupedLists[heading] = listItems;
      }
    });
    const titulo = $(element).data('titulo-ley'); // Extraer el título de la ley
    const fecha = $(element).find('td:nth-child(1) p b').text(); // Extraer la fecha (si está disponible)
    const enlace = $(element).find('td:nth-child(3) a'); // Seleccionar el enlace

    const href = enlace.attr('href'); // Obtener el href
    const linkText = enlace.text(); // Obtener el texto del enlace

    // Crear un objeto con la información deseada
    const resultItem = {
      title: titulo,
      date: fecha ? fecha : 'No disponible', // Si no hay fecha, marcar como 'No disponible'
      materia_fiscal: groupedLists,
      href: href,
      description: linkText
    };

    // Agregar el objeto a la lista
    resultList.push(resultItem);
  });
  const listLeyes = {}
  let date = ""
  for (let i = 0; i < resultList.length; i++) {
    let dateList = resultList[i].date
    if (dateList == "No disponible") {
      dateList = date
    }
    const ley = listLeyes[resultList[i].title + " " + dateList]
    if (ley != undefined) {
      listLeyes[resultList[i].title + " " + date].inclusiones.push({
        href: resultList[i].href,
        description: resultList[i].description,
        date: dateList,
      })
      continue
    }
    listLeyes[resultList[i].title + " " + dateList] =
    {
      title: resultList[i].title,
      date: dateList,
      materia_fiscal: resultList[i].materia_fiscal,
      "inclusiones": [{
        date: dateList,
        description: resultList[i].description,
        href: resultList[i].href,
      }],
    }
    date = dateList

  }
  return listLeyes

}
async function GetReciente() {
  const { nodeLevel, anio } = await GetTodayUpInfo()
  const db = await GetDB()

  const formData = `action=getNoticias&db=${db}${anio}.dbu&nodeLevel=${nodeLevel}`;
  const listLeyes = await GetNews(formData)
  console.log(JSON.stringify(listLeyes, " ", " "))
}
GetDB()
GetTodayUpInfo().then(r => console.log(r))
GetReciente()









cons
