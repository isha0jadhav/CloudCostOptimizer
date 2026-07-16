import axios from "axios";

const api = axios.create({
    baseURL: "http://3.109.158.179:5000"
});

export default api;

export const stopInstance = (id) =>
    api.post(`/api/stop-instance/${id}`);

export const startInstance = (id) =>
    api.post(`/api/start-instance/${id}`);

export const rebootInstance = (id) =>
    api.post(`/api/reboot-instance/${id}`);