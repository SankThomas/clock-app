import { useEffect } from "react";
import { useState } from "react";

export const useLocation = () => {
  const [locationData, setLocationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");

        if (!response.ok) {
          throw new Error("Failed to fetch location data");
        }

        const data = await response.json();

        setLocationData({
          city: data.city,
          country: data.country_name,
          countryCode: data.country_code,
          timezone: data.timezone,
          ip: data.ip,
        });
      } catch (error) {
        console.error("Error fetching location", error);
        setError(error.message);
        // Fallback location
        setLocationData({
          city: "London",
          country: "United Kingdom",
          countryCode: "GB",
          timezone: "Europe/London",
          ip: "Unknown",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchLocation();
  }, []);

  return { locationData, loading, error };
};
