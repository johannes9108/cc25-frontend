// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fetchData = async (api: string, endpoint = "", setState: any) => {
  try {
    const response = await fetch(api + endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();

    if (response.ok) {
      setState(Array.isArray(result) ? result : [result]);
    }
  } catch (error) {
    console.error("Error:", error);
  }
};
