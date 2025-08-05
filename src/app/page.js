"use client";
import { useEffect, useState } from "react";
const page = () => {
  const [countries, setCountries] = useState([]);
  const fetchData = async () => {
    const response = await fetch(
      "https://restcountries.com/v3.1/independent?status=true",
      {
        method: "GET",
      }
    );
    const data = await response.json();
    setCountries(data);
  };
  console.log(countries);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="flex gap-[500px]">
      {countries.map((country) => {
        return (
          <div className="flex gap-[500px]">
            <img src={country.flags.png} />
          </div>
        );
      })}
    </div>
  );
};
export default page;
