const SERVER_URL = import.meta.env.VITE_SERVER_URL;

async function apiRequest(
  getToken,
  url,
  method = "GET",
  body = null,
  extraHeaders = {}
) {
  try {
    const token = await getToken();
    console.log(url);
    const response = await fetch(`${SERVER_URL}${url}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...extraHeaders,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (err) {
    throw new Error(err.message);
  }
}

export const api = {
  getContests: (getToken) => apiRequest(getToken, "/api/contests/"),
  bookMarkContest: (getToken, id) =>
    apiRequest(getToken, `/api/bookmark/${id}`,'POST'),
  //   createUser: (userData) => apiRequest("/api/users", "POST", userData),
};
