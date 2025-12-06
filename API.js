class SimpsonsAPI {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  
async getCharacters() {
  try {
    const response = await fetch(`${this.baseURL}/characters?limit=5`);
    const result = await response.json();

   
    const characters = result.results;

    console.log("Personajes de Los Simpson:");
    characters.forEach(character => {
      console.log(`- ${character.name} (${character.gender})`);
    });
  } catch (error) {
    console.error("❌ Error al obtener personajes:", error);
  }
}

  showDelayedMessage(message, delay) {
    setTimeout(() => {
      console.log(` Mensaje después de ${delay}ms: ${message}`);
    }, delay);
  }
}

const simpsons = new SimpsonsAPI("https://thesimpsonsapi.com/api");


simpsons.getCharacters(); 
simpsons.showDelayedMessage("¡Gracias por usar la API de Los Simpson!", 4000); 