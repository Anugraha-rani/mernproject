import apiService from "../api/apiService";

// register api: called by auth component when register btn clicked

export const registerAPI = async(userData)=>{
    return await apiService("POST","/register",userData)
}

export const loginAPI = async(userData)=>{
    return await apiService("POST","/login",userData)
}


// google login api: called by auth component when google login btn clicked
export const googleLoginAPI = async (userData)=>{
    return await apiService("POST","/google-login",userData)
}

// userEdit api:called by edit component when update btn clicked
export const userUpdateAPI = async(userId,userData)=>{
    return await apiService("PUT",`/user/${userId}`,userData)  
}

// addbook api
export const addBookAPI = async (bookDetails)=>{
    return await apiService("POST",`/books`,bookDetails)
}
// getHomeBooks api : caled by home component when page opens
export const getHomePageBooksAPI = async ()=>{
    return await apiService("GET",`/home-books`,{})
}

//  user books
export const getAllUserBooksAPI = async ()=>{
    return await apiService("GET",`/user-books`,{})
}

// bought books
export const getAllUserBoughtBooksAPI = async ()=>{
    return await apiService("GET",`/bought-books`,{})
}