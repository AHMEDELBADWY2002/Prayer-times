
import axios from "axios";
import React, { useEffect, useReducer } from "react";
import App from "../App";
const intialState = {
  loading: false,
  post: [],
  error: "",
};
const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_PINDING":
      return {
        loading: true,
        post: [],
        error: "",
      };
    case "FETCH_SUCCESS":
      return {
        loading: false,
        post:action.apiData,
        error: "",
      };
    case "FETCH_ERORR":
      return {
        loading: false,
        post: [],
        error: JSON.stringify(action.apiData) || "error",
      };
    default: {
      return state;
    }
  }
};

const ApiFetching = ({onFetch,changeCitys}) => {
  const [apiFetching, dispatch] = useReducer(reducer, intialState);
  

  useEffect(() => {
    const getData = async () => {
      dispatch({ type: "FETCH_PINDING" });
      try {
        const api = await axios.get(
          `https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Eg&country=${changeCitys}`
        );
        if (api.status == 200) {
          dispatch({ type: "FETCH_SUCCESS", apiData: api.data });
          
        } else {
          dispatch({ type: "FETCH_ERORR" });
        }
      } catch (error) {
        dispatch({ type: "FETCH_ERORR", apiData: error });
      }
    };
  
    
    getData();
    
  }, [onFetch]);
  
  onFetch(apiFetching)
  
  return ;
};

export default ApiFetching;
