import { API_URL } from "../config.js";

async function getProducts(){
    return (await fetch(`${API_URL}/produtos`)).json();
}

export { getProducts };