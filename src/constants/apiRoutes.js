export const API_ROUTE = process.env.REACT_APP_API_URL || 'https://thronesapi.com';
export const CHARACTERS = '/api/v2/Characters';

export const fetchCharacters = async () => {
  const response = await fetch(`${API_ROUTE}${CHARACTERS}`);
  if (!response.ok) throw new Error('Failed to fetch characters');
  return response.json();
};

export const fetchCharacter = async (id) => {
  const response = await fetch(`${API_ROUTE}${CHARACTERS}/${id}`);
  if (!response.ok) throw new Error('Character not found');
  return response.json();
};