import React, { useState, useEffect } from "react";
import "./SearchFilterStyle.scss";

type Props = {
    onSearch: (query: string) => void;
    onFilter: (region: string) => void;
};

const SearchFilterProp: React.FC<Props> = ({ onSearch, onFilter }) => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("");
    const [activeMode, setActiveMode] = useState<"search" | "filter" | "none">("none");

    useEffect(() => {
        if (activeMode === "search" && search.trim()) {
            onSearch(search.trim());
            onFilter("");
        } else if (activeMode === "filter" && filter) {
            onSearch("");
            onFilter(filter);
        } else {
            onSearch("");
            onFilter("");
        }
    }, [search, filter, activeMode, onSearch, onFilter]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setActiveMode("search");
    };

    const handleFilterChange = (value: string) => {
        setFilter(value);
        setActiveMode("filter");
    };

    return (
        <div className="search-filter-bar">
            <input
                type="text"
                placeholder="Search for a country..."
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
            />

            <select
                value={filter}
                onChange={(e) => handleFilterChange(e.target.value)}
            >
                <option value="">Filter by Region</option>
                <option value="Africa">Africa</option>
                <option value="Americas">America</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Oceania">Oceania</option>
            </select>
        </div>
    );
};

export default SearchFilterProp;
