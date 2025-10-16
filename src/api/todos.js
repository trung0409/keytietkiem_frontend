import axiosClient from "./axiosClient";

const END_POINT = {
    TODOS: "homepage",

}
export const getHomePageAPI = () => {
    return axiosClient.get(END_POINT.TODOS);
};
