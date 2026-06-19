const BASE_URL = "http://localhost:8080/api";


export async function getData(path: string) {

  const response = await fetch(
    BASE_URL + path
  );


  const data = await response.json();


  return data;
}



export async function postData(path: string, body: object) {

  const response = await fetch(
    BASE_URL + path,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(body)
    }
  );


  const data = await response.json();


  return data;
}