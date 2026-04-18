import { getAccessToken } from '../utils/token';

const BASE_URL = 'https://notes-api.dicoding.dev/v1';

async function _fetchWithAuth(url, options = {}) {
  const accessToken = getAccessToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  });
  return response.json();
}

// AUTH
export async function register({ name, email, password }) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  const json = await response.json();
  if (json.status !== 'success') throw new Error(json.message);
  return json.message;
}

export async function login({ email, password }) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const json = await response.json();
  if (json.status !== 'success') throw new Error(json.message);
  return json.data.accessToken;
}

export async function getUserLogged() {
  const json = await _fetchWithAuth(`${BASE_URL}/users/me`);
  if (json.status !== 'success') throw new Error(json.message);
  return json.data;
}

// NOTES
export async function getActiveNotes() {
  const json = await _fetchWithAuth(`${BASE_URL}/notes`);
  if (json.status !== 'success') throw new Error(json.message);
  return json.data;
}

export async function getArchivedNotes() {
  const json = await _fetchWithAuth(`${BASE_URL}/notes/archived`);
  if (json.status !== 'success') throw new Error(json.message);
  return json.data;
}

export async function getNote(id) {
  const json = await _fetchWithAuth(`${BASE_URL}/notes/${id}`);
  if (json.status !== 'success') throw new Error(json.message);
  return json.data;
}

export async function addNote({ title, body }) {
  const json = await _fetchWithAuth(`${BASE_URL}/notes`, {
    method: 'POST',
    body: JSON.stringify({ title, body }),
  });
  if (json.status !== 'success') throw new Error(json.message);
}

export async function deleteNote(id) {
  const json = await _fetchWithAuth(`${BASE_URL}/notes/${id}`, {
    method: 'DELETE',
  });
  if (json.status !== 'success') throw new Error(json.message);
}

export async function archiveNote(id) {
  const json = await _fetchWithAuth(`${BASE_URL}/notes/${id}/archive`, {
    method: 'POST',
  });
  if (json.status !== 'success') throw new Error(json.message);
}

export async function unarchiveNote(id) {
  const json = await _fetchWithAuth(`${BASE_URL}/notes/${id}/unarchive`, {
    method: 'POST',
  });
  if (json.status !== 'success') throw new Error(json.message);
}