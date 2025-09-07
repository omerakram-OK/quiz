import {axiosPrivate} from './axios/axios'
import { baseURL } from '../Base/baseUrl';

async function getAllQuizQuestions() {
    try {
        const response = await axiosPrivate.get(`${baseURL}/accounts`);
        if (response.status === 200) {
           return  Promise.resolve(response)
        }
        else {
            return  Promise.resolve(response)
        }

    } catch (error) {
        return  Promise.reject(error)
    }
}

async function startQuiz(account) {
    try {
        const response = await axiosPrivate.post(`${baseURL}/quiz`, account);
        if (response.status === 200) {
            return Promise.resolve(response)
        }
        else{
            return Promise.reject(response)
        }

    } catch (error) {
        return Promise.reject(error);
    }
}

async function startQuizWithCounter(id) {
    try {
        const response = await axiosPrivate.put(`${baseURL}/quiz/${id}`);
        if (response.status === 200) {
            return Promise.resolve(response)
        }
        else{
            return Promise.reject(response)
        }

    } catch (error) {
        return Promise.reject(error);
    }
}

async function completeQuiz(id, value) {
    try {
        const response = await axiosPrivate.post(`${baseURL}/quiz/${id}/finish/`, value);
        if (response.status === 200) {
            return Promise.resolve(response)
        }
        else {
            return Promise.reject(response)
        }

    } catch (error) {
        return Promise.reject(error)
    }
}

export {
    completeQuiz,
    startQuiz,
    getAllQuizQuestions,
    startQuizWithCounter
}