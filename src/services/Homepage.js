import axios from "../utils/axios";

export default class serviceRight {

    static baseURL = '/home/config';

    static list(data) {
        return axios.get(this.baseURL, { params: data });
    }
    static save(data) {
        return axios.post(this.baseURL, data);
    }
    // static delete(id) {
    //     // return axios.delete(this.baseURL, { ids: id });
    //     return axios.delete(`${this.baseURL}/${id}`);
    // }
}