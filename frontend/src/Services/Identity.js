import {axiosPublic} from '../Services/axios/axiosPublic'
import { baseURL } from '../Base/baseUrl';

async function login(user_name, password) {
    try {
        const response = await axiosPublic.post(`${baseURL}/auth/token`, { email: user_name, password: password });
        console.log(response)
        if (response.status === 200) {
            localStorage.setItem('token', response.data.token.access_token);
            return response.data;
            // localStorage.setItem('token', response.data.result.token);
            // setToken(response.data.result.token);
            // history.push('/dashboard/default');
        }
        else {
            return Promise.reject();
        }

    } catch (error) {
        return Promise.reject(error);
    }
}

async function register(user) {
    try {
        const response = await axiosPublic.post(`${baseURL}/user/register`, { full_name: user.full_name,email : user.email, password: user.password ,password_confirmation :user.password_confirmation});
        console.log(response)
        if (response.status === 200) {
           // localStorage.setItem('token', response.data.token.access_token);
            return response;
            // localStorage.setItem('token', response.data.result.token);
            // setToken(response.data.result.token);
            // history.push('/dashboard/default');
        }
        else {
            return Promise.reject();
        }

    } catch (error) {
        return Promise.reject(error);
    }
}

export {
    login,
    register
}