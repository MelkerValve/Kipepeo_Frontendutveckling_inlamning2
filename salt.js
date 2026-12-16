function salt(text) {
  // Tillåtna tecken
  const tecken = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#";
  let slumpSalt = "";

  // Skapa ett salt med fyra slumpade tecken
  for (let i = 0; i < 4; i++) {
    slumpSalt += tecken.charAt(Math.floor(Math.random() * tecken.length));
  }

  // Lägg saltet först
  return reverseString(slumpSalt + text);
}