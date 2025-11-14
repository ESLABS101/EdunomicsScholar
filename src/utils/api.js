import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:4000',   // change to your backend URL
});

export default API;
