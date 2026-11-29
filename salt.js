function salt(text) {
  const tecken = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#";
  let slumpSalt = "";
  for (let i = 0; i < 4; i++) {
    slumpSalt += tecken.charAt(Math.floor(Math.random() * tecken.length));
  }
  return slumpSalt + text;
}