import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./CountryDetailStyle.scss";

interface Country {
    name: { common: string; nativeName?: Record<string, { common: string }> };
    population: number;
    region: string;
    subregion: string;
    capital?: string[];
    tld: string[];
    currencies?: Record<string, { name: string }>;
    languages?: Record<string, string>;
    borders?: string[];
    flags: { svg: string; png: string };
    cca3: string;
}

const CountryDetailProp: React.FC = () => {
    const { code } = useParams<{ code: string }>();
    const navigate = useNavigate();
    const [country, setCountry] = useState<Country | null>(null);

    useEffect(() => {
        fetch(`https://restcountries.com/v3.1/alpha/${code}`)
            .then((res) => res.json())
            .then((data) => setCountry(data[0]));
    }, [code]);

    if (!country) return <p>Loading...</p>;

    const nativeName =
        country.name.nativeName &&
        Object.values(country.name.nativeName)[0]?.common;

    const currencies = country.currencies
        ? Object.values(country.currencies).map((c) => c.name).join(", ")
        : "N/A";

    const languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A";

    return (
        <div className="country-detail">
            <button className="back-btn" onClick={() => navigate(-1)}>
                ← Back
            </button>

            <div className="detail-container">
                <img src={country.flags.svg} alt={country.name.common} />

                <div className="detail-info">
                    <h2>{country.name.common}</h2>
                    <div className="columns">
                        <div>
                            <p>
                                <b>Native Name:</b> {nativeName}
                            </p>
                            <p>
                                <b>Population:</b> {country.population.toLocaleString()}
                            </p>
                            <p>
                                <b>Region:</b> {country.region}
                            </p>
                            <p>
                                <b>Sub Region:</b> {country.subregion}
                            </p>
                            <p>
                                <b>Capital:</b> {country.capital?.[0]}
                            </p>
                        </div>
                        <div>
                            <p>
                                <b>Top Level Domain:</b> {country.tld.join(", ")}
                            </p>
                            <p>
                                <b>Currencies:</b> {currencies}
                            </p>
                            <p>
                                <b>Languages:</b> {languages}
                            </p>
                        </div>
                    </div>

                    {country.borders && (
                        <div className="borders">
                            <b>Border Countries:</b>
                            <div className="border-list">
                                {country.borders.map((border) => (
                                    <Link key={border} to={`/country/${border}`} className="border-btn">
                                        {border}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CountryDetailProp;
