# Day 202: Interface Implementation via Object Response Stracture
This (`.md`) file have the list of my todays learning
---

## 1. TypeScript Code Snipt
* **`Practical Approch`**


```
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

```

