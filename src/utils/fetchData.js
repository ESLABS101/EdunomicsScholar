import axios from "axios";
import API_URL from '../service/url'
// donor signup and login

export const signupDonorAPI = async (url, post) => {
  //console.log(post,"error") //Removed incorrect debug log

  try{                                    // add a try-catch block 
  const res = await axios.post(
    `${API_URL}/user/${url}`, //fix the Wrong API URL format
    post
  );
  console.log("res",res)
  return res;
  } catch(err){
    console.error("Signup Donor Error:", err);
    throw err;
  }
};

export const signinDonorAPI = async (url, post, token) => {
  try{
  const res = await axios.post(
    `${API_URL}/user/${url}`, //fix the Wrong API URL format
    post,
    {
      headers: { Authorization: `Bearer ${token}` }, // fix the Wrong Authorization Header
    }
  );
  return res;
  }catch(err){
    console.error("Signin Donor Error:", err);
    throw err;
  }
};

// appli sign up  & login

export const signupAppliAPI = async (url, post) => {
  try{
  const res = await axios.post(
    `${API_URL}/user/${url}`, //fix the Wrong API URL format
    post
  );
  return res;
  }catch(err){
    console.error("Signup Applicant Error:", err);
    throw err;
  }
};

export const signinAppliAPI = async (url, post, token) => {
  try{
  const res = await axios.post(
    `${API_URL}/user/${url}`, //fix the Wrong API URL format
    post,
    {
      headers: { Authorization: `Bearer ${token}` }, // fix the Wrong Authorization Header
    }
  );
  return res;
  }catch(err){
    console.error("Signin Applicant Error:", err);
    throw err;
  }
};
