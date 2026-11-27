import axios from 'axios';

export const api = axios.create({
  baseURL:
    'https://dealer-erp-production.up.railway.app',
});
