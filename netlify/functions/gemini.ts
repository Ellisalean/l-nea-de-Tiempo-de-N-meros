import { GoogleGenAI, Type } from "@google/genai";
import type { Handler } from "@netlify/functions";

// Duplicating types here to avoid complex monorepo setups for this simple case.
enum EventCategory {
  Censo = 'Censo y Organización',
  Leyes = 'Leyes y Rituales',
  Viaje = 'Viaje y Queja',
  Rebelion = 'Rebelión y Juicio',
  Conquista = 'Conquista y Asentamiento',
}

interface TimelineEvent {
  title: string;
  chapters: string;
  description: string;
  location: string;
  category: EventCategory;
}

const API_KEY = process.env.API_KEY;

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: "Título breve del evento en español.",
      },
      chapters: {
        type: Type.STRING,
        description: "Capítulos bíblicos correspondientes, ej. 'Números 1-2'.",
      },
      description: {
        type: Type.STRING,
        description: "Un párrafo conciso en español que resuma el evento.",
      },
      location: {
        type: Type.STRING,
        description: "La ubicación geográfica donde ocurrió el evento.",
      },
      category: {
        type: Type.STRING,
        description: "La categoría del evento. Debe ser uno de: 'Censo y Organización', 'Leyes y Rituales', 'Viaje y Queja', 'Rebelión y Juicio', 'Conquista y Asentamiento'.",
      },
    },
    required: ["title", "chapters", "description", "location", "category"],
  },
};

const handler: Handler = async (event, context) => {
  if (!API_KEY) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "API_KEY no está configurada en el servidor." }),
    };
  }

  try {
    const prompt = `
      Genera una línea de tiempo detallada de los eventos clave en el libro de Números de la Biblia.
      Quiero que la respuesta sea un objeto JSON que sea un array de eventos.
      Cada evento en el array debe ser un objeto con las siguientes propiedades: 'title', 'chapters', 'description', 'location', y 'category'.
      Asegúrate de que la categoría sea una de las opciones predefinidas. Cubre al menos 12-15 eventos significativos desde el principio hasta el final del libro.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);

    if (!Array.isArray(parsedData)) {
      throw new Error("La respuesta de la API no es un array válido.");
    }
    
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsedData),
    };

  } catch (error) {
    console.error("Error en la función de Netlify:", error);
    const errorMessage = error instanceof Error ? error.message : "Error desconocido en el servidor.";
    return {
      statusCode: 500,
      body: JSON.stringify({ error: `Error al contactar la API de Gemini: ${errorMessage}` }),
    };
  }
};

export { handler };
