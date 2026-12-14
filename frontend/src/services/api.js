import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    header: {
        "content-Type": "application/json",
    },
});

export default api;