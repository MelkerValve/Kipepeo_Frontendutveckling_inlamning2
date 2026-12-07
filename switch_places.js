function switchPlaces(message) {
	const messageArray = message.split("");
	const firstlayerswitched = [];
	const secondlayerswitched = [];

	// EXtrahera mängd
	const numberofrepetitions = Math.floor(messageArray.length / 4);
	const rest = messageArray.slice(numberofrepetitions * 4);

	// Byt plats i par
	for (let i = 0; i < numberofrepetitions * 4; i += 2) {
		firstlayerswitched[i / 2] = messageArray[i + 1] + messageArray[i];
	}

	// Byt plats av par i par
	for (let i = 0; i < numberofrepetitions * 2; i += 2) {
		secondlayerswitched[i / 2] = firstlayerswitched[i + 1] + firstlayerswitched[i];
	}

	// Return
	secondlayerswitched.push(rest.join(""));
	return secondlayerswitched.join("");

}
