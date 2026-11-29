function switchPlaces(message)
{
	messageArray = message.split("");
	firstlayerswitched = []; 
	secondlayerswitched = [];

	// Take out amount getting scrambled and rest
	numberofrepetitions = Math.floor(messageArray.length / 4);
	rest = messageArray.slice(numberofrepetitions*4);

	// Switch place in pairs
	for( let i = 0; i < numberofrepetitions * 4; i+=2)
	{
		firstlayerswitched[i/2] = messageArray[i+1] + messageArray[i];
	}

	// Switch place of pairs in pair
	for( let i = 0; i < numberofrepetitions*2; i+=2)
	{
		secondlayerswitched[i/2]= firstlayerswitched[i+1] + firstlayerswitched[i];
	}

	// join and return
	secondlayerswitched.push(rest.join(""));
	return secondlayerswitched.join("");
	
}
