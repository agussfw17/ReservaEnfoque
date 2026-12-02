import { api } from "../utils/api.js";

export async function activityCategory(token) {
    try {
        const res = await api.get(`${process.env.URL_BASE}/activitycategory/?from=FRONTEND`, {
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
            },
        });
        
        const data = res.data;
        
        if (!Array.isArray(data?.description)) {
            throw new Error(`Respuesta de /activitycategory invalida (HTTP ${res.status}): description debe ser una lista.`);
        }

        const deporte    = data.description.find(d => d?.name === "Deportes");

        if (deporte?.id == null || deporte.id === "") {
            throw new Error('No se encontro la categoria Deportes con un identificador valido.');
        }
        return deporte.id;
    }catch (err) {
        console.error('Error en getActivityCategory:', err.message);
        throw err;
    }   
}
