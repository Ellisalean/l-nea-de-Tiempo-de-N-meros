import { TimelineEvent } from '../types';

export const fetchTimelineEvents = async (): Promise<TimelineEvent[]> => {
  try {
    // This now calls our secure Netlify Function instead of the Gemini API directly.
    const response = await fetch('/.netlify/functions/gemini');
    
    if (!response.ok) {
      let errorMsg = `Error del servidor: ${response.status} ${response.statusText}`;
      try {
        // Try to get a more specific error message from the function's response.
        const errorData = await response.json();
        errorMsg = errorData.error || errorMsg;
      } catch (e) {
        // If the response isn't JSON, use the original status message.
      }
      throw new Error(errorMsg);
    }
    
    const data = await response.json();
    return data as TimelineEvent[];
  } catch (error) {
    console.error("Error al obtener eventos de la línea de tiempo:", error);
    if (error instanceof Error) {
        throw new Error(`No se pudo cargar la línea de tiempo: ${error.message}`);
    }
    throw new Error("Ocurrió un error desconocido al obtener los datos de la línea de tiempo.");
  }
};