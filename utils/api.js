import axios from "axios";

// La API devuelve otro formato con el User-Agent predeterminado de Axios.
export const api = axios.create({
  headers: {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.0.0 Safari/537.36",
  },
  timeout: 20000,
});
