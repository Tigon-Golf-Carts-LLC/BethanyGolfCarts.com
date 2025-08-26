import { Route } from "wouter";
import LocationPageTemplate from "./LocationPageTemplate";
import { BETHANY_BEACH_AREA_MUNICIPALITIES } from "@/data/bethanyBeachAreaMunicipalities";

export default function BethanyBeachAreaLocationPages() {
  return (
    <>
      {BETHANY_BEACH_AREA_MUNICIPALITIES.map((municipality) => (
        <Route 
          key={municipality.slug} 
          path={municipality.url} 
          component={() => <LocationPageTemplate municipality={municipality} />} 
        />
      ))}
    </>
  );
}