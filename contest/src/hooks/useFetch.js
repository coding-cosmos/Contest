import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import { toast } from "sonner";

export function useFetch() {
  const { getAccessTokenSilently } = useAuth0();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async (request, params = []) => {
    console.log("calling...");
    setLoading(true);
    setError(null);

    try {
      console.log("hlerrelrjelr....");
      const result = await request(getAccessTokenSilently, ...params);
    //   console.log(result);
      setData(result);
    } catch (err) {
      setError(err.message);
      console.log(err);
        toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, fetchData };
}
