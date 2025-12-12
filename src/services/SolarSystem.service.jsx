import axios from "axios";

export async function  GetAllSolarSystems(){
    const request =await axios.get("https://localhost:7159/api/SolarSystem")
    return request.data;
}