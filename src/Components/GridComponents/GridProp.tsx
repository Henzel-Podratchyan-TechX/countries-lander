import React from "react";
import "./GridStyle.scss"
import type {Country} from "../Country.ts";
import GridElement from "../GridElementComponents/GridElementProp.tsx";

type GridPropProperties = {
    countries: Country[];
    loading: boolean;
};

const GridProp: React.FC<GridPropProperties> = ({ countries, loading }) => {
    if (loading) {
        return <p>Loading...</p>;
    }

    return (
        <div className="country-grid">
            {countries.map((country) => (
                <GridElement key={country.name} country={country} />
            ))}
        </div>
    );
}

export default GridProp;
