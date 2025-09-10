import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/HeaderComponents/HeaderProp.tsx";
import Grid from "./Components/GridComponents/GridProp.tsx";
import SearchFilter from "./Components/SerachFilterComponenets/SearchFilterProp.tsx";
import CountryDetail from "./Components/CountryDetailComponents/CountryDetailProp.tsx";
import { useState, useEffect } from "react";
import type { Country } from "./Components/Country.ts";

function App() {
    const [darkMode, setDarkMode] = useState(false);
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("");

    const handleToggleTheme = () => {
        setDarkMode((prev) => !prev);
        document.body.classList.toggle("dark");
    };

    useEffect(() => {
        const fetchCountries = async () => {
            setLoading(true);
            try {
                let url = "https://restcountries.com/v3.1/independent?status=true";

                if (search) {
                    url = `https://restcountries.com/v3.1/name/${search}`;
                } else if (region) {
                    url = `https://restcountries.com/v3.1/region/${region}`;
                }

                const response = await fetch(url);
                const data = await response.json();

                if (Array.isArray(data)) {
                    const mapped: Country[] = data.map((country: any) => ({
                        cca3: country.cca3,
                        name: country.name.common,
                        population: country.population,
                        region: country.region,
                        capital: country.capital?.[0] || "N/A",
                        flagUrl: country.flags.svg,
                    }));
                    setCountries(mapped);
                } else {
                    setCountries([]);
                }
            } catch (error) {
                console.error("Error fetching countries:", error);
                setCountries([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCountries().then(r => {
            console.log(r);
        });
    }, [search, region]);

    return (
        <div className={darkMode ? "dark" : ""}>
            <Router>
                <Routes>
                    <Route path="/" element={
                        <>
                            <Header onToggleTheme={handleToggleTheme} />
                            <SearchFilter onSearch={setSearch} onFilter={setRegion} />
                            <Grid countries={countries} loading={loading} />
                        </>
                    } />
                    <Route path="/country/:code" element={
                        <>
                            <Header onToggleTheme={handleToggleTheme} />
                            <CountryDetail />
                        </>
                    } />
                </Routes>
            </Router>
        </div>
    );
}

export default App;
