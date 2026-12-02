import { api } from "../utils/api.js";

export async function activityTime(token, userId, activityId, dow) {
  try {
    const res = await api.get(`${process.env.URL_BASE}/activitytime/?id=${activityId}&dow=${dow}&userId=${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    const data = res.data;
    if (!Array.isArray(data?.description)) {
      throw new Error(`Respuesta de /activitytime invalida (HTTP ${res.status}): description debe ser una lista.`);
    }
   
    const volley = data.description.find(
        d => d?.name === 'Volley Social Intermedio / Avanzado'
    );

    if (volley?.id == null || volley.id === "") {
      throw new Error(`No se encontro Volley Social Intermedio / Avanzado para el dia ${dow}.`);
    }
    
    return volley.id;

  } catch (err) {
    console.error('Error en getActivityTime:', err.message);
    throw err;
  }
}
