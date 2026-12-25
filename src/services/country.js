import axios from 'axios';

const baseUrl = '/api/countries';

const getAll = () => {
  const request = axios.get(baseUrl, { timeout: 15000 });
  return request.then((response) => response.data);
};

export default { getAll };
