import { useEffect, useState } from "react";
import getLocalTime from "../helpers/getLocalTime";

const localCache = {};

const useFetch = (url) => {
    const [dataFetch, setDataFetch] = useState({
        name: null,
        weather: [],
        data: null,
        timezone: null,
        isLoading: true,
        error: null,
        hasError: false
    });

    const getFetch = async () => {
        loadingStateManegment(true);

        if (localCache[url]) {
            console.log('usando cache');
            const { localTime } = getLocalTime(localCache[url].timezone);
            setDataFetch({
                name: localCache[url].name,
                country: localCache[url].country,
                weather: localCache[url].weather,
                data: localCache[url].main,
                timezone: localTime,
                isLoading: localCache[url].isLoading,
                error: localCache[url].error,
                hasError: localCache[url].hasError
            });
            return;
        }

        const resp = await fetch(url);
        if (!resp.ok) {
            setDataFetch({
                name: null,
                weather: null,
                data: null,
                timezone: null,
                isLoading: false,
                hasError: true,
                error: {
                    code: resp.status,
                    message: resp.statusText
                }
            });
            return;
        };
        const data = await resp.json();
        const { main, name, weather, timezone, sys } = data;
        const { localTime } = getLocalTime(timezone);
        setDataFetch({
            name: name,
            country: sys.country,
            weather: weather,
            data: main,
            timezone: localTime,
            isLoading: false,
            error: null,
            hasError: false
        });
        // Guardamos todo el conjunto de datos en el cache
        localCache[url] = data;
    };

    useEffect(() => {
        getFetch();
    }, [url]);

    const loadingStateManegment = (boolean) => {
        setDataFetch((prevState) => ({
            ...prevState,
            isLoading: boolean,
        }));
    };

    return {
        name: dataFetch.name,
        country: dataFetch.country,
        weather: dataFetch.weather,
        data: dataFetch.data,
        timezone: dataFetch.timezone,
        isLoading: dataFetch.isLoading,
        error: dataFetch.error,
        hasError: dataFetch.hasError
    };
};

export default useFetch;
