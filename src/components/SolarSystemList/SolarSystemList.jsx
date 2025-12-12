import { Suspense, use } from "react";
import { GetAllSolarSystems } from "../../services/SolarSystem.service";


export default function SolarSystemList() {
     
        const promise=GetAllSolarSystems();
              
     
    return(
        <>
        <div>
           
                <Suspense fallback="Chargement ..">
                  <PromiseRequester myPromise={promise}/>
                </Suspense>
           
           
        </div>
        
        </>
    )
}
function PromiseRequester({myPromise}){
    const data = use (myPromise);
    return(
        <>
        <ul>
            {
                data.map(d=>(
                    <li key={d.id}>{d.name}</li>
                ) )
            }
        </ul>
        </>
    )

}