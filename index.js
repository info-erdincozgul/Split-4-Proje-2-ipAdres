import axios from 'axios';


export async function ipAdresimiAl() {
  return await axios({
    method: 'get',
    url: 'https://apis.ergineer.com/ipadresim',
  }).then(function (response) {
    return response.data;
  });
}


export async function getData() {
  const ip = await ipAdresimiAl();
  return axios
    .get(`https://apis.ergineer.com/ipgeoapi/${ip}`)
    .then((response) => response.data)
    .catch((error) => console.log(error));
}


export function cardOlustur(ipObject) {
  const div = document.createElement('div');
  div.classList.add('card');

  const image = document.createElement('img');
  image.src = `https://flaglog.com/codes/standardized-rectangle-120px/${ipObject['ülkeKodu']}.png`;
  div.appendChild(image);

  const div2 = document.createElement('div');
  div2.classList.add('card-info');
  div.appendChild(div2);

  const h3 = document.createElement('h3');
  h3.classList.add('ip');
  h3.textContent = ipObject['sorgu'];
  div2.appendChild(h3);

  const ulke = document.createElement('p');
  ulke.classList.add('ulke');
  ulke.textContent = `${ipObject['ülke']} (${ipObject['ülkeKodu']})`;
  div2.appendChild(ulke);

  const enlemBoylam = document.createElement('p');
  enlemBoylam.textContent = `Enlem: ${ipObject['enlem']} Boylam: ${ipObject['boylam']}`;
  div2.appendChild(enlemBoylam);

  const sehir = document.createElement('p');
  sehir.textContent = `Şehir: ${ipObject['şehir']}`;
  div2.appendChild(sehir);

  const saat = document.createElement('p');
  saat.textContent = `Saat dilimi: ${ipObject['saatdilimi']}`;
  div2.appendChild(saat);

  const para = document.createElement('p');
  para.textContent = `Para birimi: ${ipObject['parabirimi']}`;
  div2.appendChild(para);

  const isp = document.createElement('p');
  isp.textContent = `ISP: ${ipObject['isp']}`;
  div2.appendChild(isp);

  return div;
}
