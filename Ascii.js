function ascii(text) {
  const teckenLista = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖabcdefghijklmnopqrstuvwxyzåäö0123456789 !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
  const antalTecken = teckenLista.length;
  const slumpTal = Math.floor(Math.random() * (antalTecken - 1)) + 1;

  const shifted = text
    .split('')
    .map(tecken => {
      const index = teckenLista.indexOf(tecken);

      if (index !== -1) {
        const nyttIndex = (index + slumpTal) % antalTecken;
        return teckenLista[nyttIndex];
      }

      return tecken;
    })
    .join('');

  const result = teckenLista[slumpTal] + shifted;
  alert(slumpTal)
  return result;
}