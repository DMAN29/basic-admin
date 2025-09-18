import axios from "../utils/axios";

export default class serviceRight {

    static baseURL = '/team';

    static list(data) {
        return axios.get(this.baseURL+'/admin', { params: data });
    }
    static save(data, query) {
        if (data.id) {
            return axios.put(`${this.baseURL}/${data.id}`, data); // update
        }
        return axios.post(this.baseURL, data, { params: query });
    }
    static delete(id) {
        // return axios.delete(this.baseURL, { ids: id });
        return axios.delete(`${this.baseURL}/${id}`);
    }
}