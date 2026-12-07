function ascii(text) {
  // Tecken som får flyttas 
  const teckenLista = "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖabcdefghijklmnopqrstuvwxyzåäö0123456789 !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";
  const antalTecken = teckenLista.length;

  // Slumpa ett förskjutningsvärde mellan 1 och det sista giltiga indexet
  const slumpTal = Math.floor(Math.random() * (antalTecken - 1)) + 1;

  // Flytta varje känt tecken samma antal steg i teckenlistan
  const shifted = text
    .split('')
    .map(tecken => {
      const index = teckenLista.indexOf(tecken);

      // Tecken som inte finns i listan lämnas oförändrade
      if (index !== -1) {
        const nyttIndex = (index + slumpTal) % antalTecken;
        return teckenLista[nyttIndex];
      }
      return tecken;
    })
    .join('');

  // Lägg till förskjutningen i början
  const result = teckenLista[slumpTal] + shifted;
  alert(slumpTal)
  return result;
}