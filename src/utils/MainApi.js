import { appConfig } from "../config/Config";
import { sendAuthorizeGetRequest, sendPostFormData } from "./CommonHelper";

const mainApi = {
    register: function (data) {
        const url = `${appConfig.BASE_URL}auth/register`;
        return sendPostFormData(url, data);
    },
    login: function (data) {
        const url = `${appConfig.BASE_URL}auth/login`;
        return sendPostFormData(url, data);
    },
    profile: function () {
        const url = `${appConfig.BASE_URL}user/profile`;
        return sendAuthorizeGetRequest(url);
    },
    profileSuggestion: function () {
        const url = `${appConfig.BASE_URL}user/profile-suggestion`;
        return sendAuthorizeGetRequest(url);
    },
    recentProfileSuggestion: function () {
        const url = `${appConfig.BASE_URL}user/recent-profile`;
        return sendAuthorizeGetRequest(url);
    },
    membershipPlan: function () {
        const url = `${appConfig.BASE_URL}user/membership-plan`;
        return sendAuthorizeGetRequest(url);
    }
};
export default mainApi;