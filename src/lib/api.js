import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1'

const api = axios.create({
    baseURL: BASE_URL,
})

let onUnauthorizedHandler = null

export function setUnauthorizedHandler(handler) {
  onUnauthorizedHandler = handler
}

api.interceptors.request.use((config) =>{
    const token = localStorage.getItem('rozgar_token')
    if(token) config.headers.Authorization= `Bearer ${token}`
    return config
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const isAuthUrl = error.config?.url?.includes('/auth/')
        const token = localStorage.getItem('rozgar_token')

        if (error.response?.status === 401 && token && !isAuthUrl) {
            if (onUnauthorizedHandler) {
                onUnauthorizedHandler()
            } else {
                localStorage.removeItem('rozgar_token')
                localStorage.removeItem('rozgar_user')
            }
        }
        return Promise.reject(error)
    }
)

export default api