const API_URL = "/api/cars";

export const getCars = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const createCar = async (carData) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(carData),
  });
  return response.json();
};

export const updateCar = async (id, carData) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(carData),
  });
  return response.json();
};

export const deleteCar = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
