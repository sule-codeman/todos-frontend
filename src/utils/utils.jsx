export function checkCookies() {
  return fetch(`${import.meta.env.VITE_API_URL}/check-cookies`, {
    method: "GET",
    credentials: "include",
  }).then((res) => res.json()).then((data) => data.cookies);
}

export function fetchData() {
  return fetch(`${import.meta.env.VITE_API_URL}/fetch-data`, {
    method: "GET",
    credentials: "include",
  });
}

export function createTodo(task) {
  return fetch(`${import.meta.env.VITE_API_URL}/create-todo`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ task }),
    credentials: "include",
  });
}

export function updateTodo(id) {
  fetch(`${import.meta.env.VITE_API_URL}/update-todo/${id}`, {
    method: "PATCH",
    credentials: "include",
  });
}

export function deleteTodo(id) {
  fetch(`${import.meta.env.VITE_API_URL}/delete-todo/${id}`, {
    method: "DELETE",
    credentials: "include",
  });
}
