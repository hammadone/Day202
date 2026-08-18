interface Geo {
	lat: string;
	lng: string;
}

interface Company {
	companyName: string;
	catchphrase: string;
}

interface userProfile {
	id: number;
	username: string;
	location: Geo;
	company?: Company;
}


//Implementation

const activeUser: userProfile = {
	id: 43,
	username: "dev_Coder",
	location: {
		lat: "-37.11",
		lng: "81.99"
	}
};

//Printing Ouptu

console.log(`User ID:${activeUser.id}`);
console.log(`username: ${activeUser.username}`);
console.log(`Latitue & : ${activeUser.location.lat},Longtitue: ${activeUser.location.lng}`)