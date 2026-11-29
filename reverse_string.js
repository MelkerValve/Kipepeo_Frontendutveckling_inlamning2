function reverseString(string) {
	const array = string.split("");
	array.reverse();
	string = array.join("");
	return string;
}
