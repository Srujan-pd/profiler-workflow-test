export function getUsers() {
  return fetch('/api/users').then(res => res.json());
}

export function deleteUser(id) {
  return fetch(`/api/users/${id}`, { method: 'DELETE' });
}
