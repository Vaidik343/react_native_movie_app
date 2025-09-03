import { useEffect, useState } from 'react';




const useFetch =<T> (fetchFunction: () => Promise<T>, autoFetch = true) => {
    const [data, setData ] = useState<T | null>(null);
    const [loading, setLoading] = useState(autoFetch);
    const [error, setError] = useState<string | null>(null);


     const fetchData = async () => {
        try {
            setLoading(true);
            setError(null);
            const result = await fetchFunction();
            setData(result)
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError(String(error));
            }
        }
        finally {
            setLoading(false);
        }

    }


       const reset = () => {
            setData(null);
            setLoading(false);
            setError(null);

        }

        useEffect( () => {
            if(autoFetch){
                fetchData();
            }
        }, [])

        return{ data, loading, error, refetch: fetchData, reset};
}

export default useFetch;