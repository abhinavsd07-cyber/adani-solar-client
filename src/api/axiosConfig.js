import axios from 'axios';

const axiosConfig = axios.create({
  baseURL: 'https://adani-solar-server-2.onrender.com', // your deployed Render server
  headers: { 'Content-Type': 'application/json' }
});

export default axiosConfig;
