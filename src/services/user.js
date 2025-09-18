import axios from "../utils/axios";

export default class service{

    static baseURL = '';

    static login(data){
        return axios.post( this.baseURL + "/auth/login", data);
    }
    static validateToken(data){
        return axios.post("../validate-token", data);
    }
    static profile(data){
        return axios.get(this.baseURL + "/profile", {params: data});
    }
    static saveProfile(data){
        return axios.post(this.baseURL + "/save-profile", data);
    }
    static updatePassword(data){
        return axios.post(this.baseURL + "/update-password", data);
    }
   
    ///// user api
    static listUser(data) {
        return axios.get(this.baseURL + '/user/list', { params: data });
    }
    static saveUser(data) {
        return axios.post(this.baseURL + '/user/save',data);
    }
    static deleteUser(id) {
        return axios.post(this.baseURL + '/user/delete', { ids: id });
    }
}