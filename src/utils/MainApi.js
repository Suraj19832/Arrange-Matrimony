import { appConfig } from "../config/Config";
import { sendPostFormData } from "./CommonHelper";

const mainApi = {
    register: function (data) {
        const url = `${appConfig.BASE_URL}auth/register`;
        return sendPostFormData(url, data);
    },
    login: function (data) {
        const url = `${appConfig.BASE_URL}auth/login`;
        return sendPostFormData(url, data);
    }
};
export default mainApi;