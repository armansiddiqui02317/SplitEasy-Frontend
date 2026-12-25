
const API_URL = "http://localhost:5000/api";

// Get all people
export const getPeople = async () => {
  const response = await fetch(`${API_URL}/people`);

  if (!response.ok) {
    throw new Error("Failed to fetch people");
  }

  return response.json();
};

// Add person
export const addPerson = async (name) => {
  const response = await fetch(`${API_URL}/people`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add person");
  }

  return data;
};

// Delete person
export const deletePerson = async (id) => {
  const response = await fetch(`${API_URL}/people/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete person");
  }

  return data;
};

// Get all expenses
export const getExpenses = async () => {
  const response = await fetch(`${API_URL}/expenses`);

  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }

  return response.json();
};

// Add expense
export const addExpense = async (expense) => {
  const response = await fetch(`${API_URL}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expense),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add expense");
  }

  return data;
};

// Update expense
export const updateExpense = async (id, expense) => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expense),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update expense");
  }

  return data;
};

// Delete expense
export const deleteExpense = async (id) => {
  const response = await fetch(`${API_URL}/expenses/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete expense");
  }

  return data;
};
