export const getData = () => {
  try {
    const serializedData = localStorage.getItem('todo_tasks');
    return serializedData ? JSON.parse(serializedData) : undefined;
  } catch (err) {
    console.error("Error reading from localStorage", err);
    return undefined;
  }
};

export const setData = (data) => {
  try {
    const serializedData = JSON.stringify(data);
    localStorage.setItem('todo_tasks', serializedData);
  } catch (err) {
    console.error("Error writing to localStorage", err);
  }
};