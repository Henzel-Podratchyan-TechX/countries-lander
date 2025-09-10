import React from "react";
import "./GridElementStyle.scss";
import type {Country} from "../Country.ts";
import {Link} from "react-router-dom";


const GridElement: React.FC<{ country: Country }> = ({ country }) => {
    return (
        <div className="country-card">
            <Link to={`/country/${country.cca3}`}>
                <img className="country-flag" src={country.flagUrl} alt={country.name} />

                <div className="country-info">
                    <h2 className="country-name">{country.name}</h2>
                    <p>
                        <strong>Population:</strong>{" "}
                        {country.population.toLocaleString("en-US")}
                    </p>
                    <p>
                        <strong>Region:</strong> {country.region}
                    </p>
                    <p>
                        <strong>Capital:</strong> {country.capital}
                    </p>
                </div>
            </Link>
        </div>
    );
}

export default GridElement;
