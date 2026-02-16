import { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export const CurrencyProvider = ({ children }) => {
    const [currency, setCurrency] = useState('USD'); // default to USD
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Geo-IP lookup to auto-detect India
        const detectCurrency = async () => {
            try {
                const res = await fetch('https://ipapi.co/json/');
                const data = await res.json();
                if (data.country_code === 'IN') {
                    setCurrency('INR');
                }
            } catch (err) {
                console.warn('Geo-IP lookup failed, defaulting to USD');
            } finally {
                setLoading(false);
            }
        };
        detectCurrency();
    }, []);

    const toggleCurrency = () => {
        setCurrency((prev) => (prev === 'USD' ? 'INR' : 'USD'));
    };

    return (
        <CurrencyContext.Provider value={{ currency, setCurrency, toggleCurrency, loading }}>
            {children}
        </CurrencyContext.Provider>
    );
};
