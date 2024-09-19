import { appConfig } from "../config/Config";
import { ContactUs } from "../features";
import { sendAuthPostFormData, sendAuthorizeGetRequest, sendPostFormData } from "./CommonHelper";

const mainApi = {
    register: function (data) {
        const url = `${appConfig.BASE_URL}auth/register`;
        return sendPostFormData(url, data);
    },
    registerOtp: function (data) {
        const url = `${appConfig.BASE_URL}auth/send-register-otp`;
        return sendPostFormData(url, data)
    },
    login: function (data) {
        const url = `${appConfig.BASE_URL}auth/login`;
        return sendPostFormData(url, data);
    },
    verifyLogin: function (data) {
        const url = `${appConfig.BASE_URL}auth/verify-otp`;
        return sendPostFormData(url, data);
    },
    verifyOTP: function (data) {
        const url = `${appConfig.BASE_URL}auth/send-otp`;
        return sendPostFormData(url,data)
    },
    profile: function () {
        const url = `${appConfig.BASE_URL}user/profile`;
        return sendAuthorizeGetRequest(url);
    },
    profileSuggestion: function (page) {
        const url = `${appConfig.BASE_URL}user/profile-suggestion`;
        return sendAuthorizeGetRequest(url, page);
    },
    recentProfileSuggestion: function () {
        const url = `${appConfig.BASE_URL}user/recent-profile`;
        return sendAuthorizeGetRequest(url);
    },
    membershipPlan: function () {
        const url = `${appConfig.BASE_URL}user/membership-plan`;
        return sendAuthorizeGetRequest(url);
    },
    succesStories: function (page) {
        const url = `${appConfig.BASE_URL}user/success-stories`;
        return sendAuthorizeGetRequest(url, page);
    },
    latestStories: function (page) {
        const url = `${appConfig.BASE_URL}user/latest-stories`;
        return sendAuthorizeGetRequest(url, page);
    },
    youLikeSomeone: function (page) {
        const url = `${appConfig.BASE_URL}user/you-like-someone`;
        return sendAuthorizeGetRequest(url, page);
    },
    profileStatement: function (page) {
        const url = `${appConfig.BASE_URL}user/profile-statement`;
        return sendAuthorizeGetRequest(url, page);
    },
    someoneLikeYou: function (page) {
        const url = `${appConfig.BASE_URL}user/someone-like-you`;
        return sendAuthorizeGetRequest(url, page);
    },
    gothramListing: function () {
        const url = `${appConfig.BASE_URL}master/gothram`;
        return sendAuthorizeGetRequest(url);
    },
    casteListing: function () {
        const url = `${appConfig.BASE_URL}master/caste`;
        return sendAuthorizeGetRequest(url);
    },
    contactDetails: function () {
        const url = `${appConfig.BASE_URL}master/contact-details`;
        return sendAuthorizeGetRequest(url);
    },
    religionListing: function () {
        const url = `${appConfig.BASE_URL}master/religion`;
        return sendAuthorizeGetRequest(url);
    },
    shortList: function (page) {
        const url = `${appConfig.BASE_URL}user/shortlist-list`;
        return sendAuthorizeGetRequest(url, page);
    },
    officeTagList: function (page) {
        const url = `${appConfig.BASE_URL}user/office-tag`;
        return sendAuthorizeGetRequest(url, page);
    },
    singleProfileDetails: function (data) {
        const url = `${appConfig.BASE_URL}user/profile-details`;
        return sendAuthPostFormData(url, data);
    },
    dashboardBanners: function () {
        const url = `${appConfig.BASE_URL}master/dashboard_banners`;
        return sendAuthorizeGetRequest(url);
    },
    dashboardVideos: function () {
        const url = `${appConfig.BASE_URL}master/dashboard-video`;
        return sendAuthorizeGetRequest(url);
    },
    profileLike: function (data) {
        const url = `${appConfig.BASE_URL}user/like`;
        return sendAuthPostFormData(url, data);
    },
    profileShortList: function (data) {
        const url = `${appConfig.BASE_URL}user/shortlist`;
        return sendAuthPostFormData(url, data);
    },
    searchProfileList: function (data) {
        const url = `${appConfig.BASE_URL}user/search`;
        return sendAuthPostFormData(url, data);
    },
    contactUs: function (data) {
        const url = `${appConfig.BASE_URL}user/contact-us`;
        return sendAuthPostFormData(url, data);
    },
    userDeactivate: function (data) {
        const url = `${appConfig.BASE_URL}user/profile-deactivate`;
        return sendAuthPostFormData(url, data);
    },
    getPlan: function (data) {
        const url = `${appConfig.BASE_URL}payment/create-order`;
        return sendAuthPostFormData(url, data);
    },
    getPlanStatus: function (data) {
        const url = `${appConfig.BASE_URL}payment/check-order-status`;
        return sendAuthPostFormData(url, data);
    },
    notioficationListing: function (data) {
        const url = `${appConfig.BASE_URL}user/notifications`;
        return sendAuthorizeGetRequest(url, data);
    },
    notioficationNextDate: function (data) {
        const url = `${appConfig.BASE_URL}user/notification/date`;
        return sendAuthorizeGetRequest(url, data);
    },
    notioficationCount: function () {
        const url = `${appConfig.BASE_URL}user/notification/count`;
        return sendAuthorizeGetRequest(url);
    },
    notioficationSeen: function () {
        const url = `${appConfig.BASE_URL}user/notification/seen`;
        return sendAuthorizeGetRequest(url);
    },
    
};
export default mainApi;