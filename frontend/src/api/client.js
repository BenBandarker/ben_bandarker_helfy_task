import axios from 'axios'
const client = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })

export async function api(method, url, data) {
  try {
    const res = await client({ method, url, data })
    return [res.data.data, null]
  } catch (e) {
    const msg = e?.response?.data?.error?.message || e.message
    return [null, msg]
  }
}
