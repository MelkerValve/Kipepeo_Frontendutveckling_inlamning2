function reverseString(string) {
	// Dela upp strängen i enskilda tecken
	const array = string.split("");
	array.reverse();

	// Sätt ihop tecknen igen
	string = array.join("");
	return switchPlaces(string);
}
