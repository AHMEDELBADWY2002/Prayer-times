import axios from "axios";
import React, { Children, createContext, useEffect, useReducer, useState } from "react";
import { MoonLoader } from "react-spinners";

export const storeContext = createContext({});

const intialState = {
  loading: false,
  post: [],
  error: "",
};
const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_PENDING":
      return {
        loading: true,
        post: [],
        error: "",
      };
    case "FETCH_SUCCESS":
      return {
        loading: false,
        post: action.apiData,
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
const ContextApiFetching = ({ children ,changeCityName}) => {
  const [apiFetching, dispatch] = useReducer(reducer, intialState);
  const [changeCity, setChangeCity] = useState("cairo");

// console.log(changeCitys);

useEffect(() => {
  const getData = async () => {
    dispatch({ type: "FETCH_PENDING" });
    try {
      const api = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?city=${changeCity}&country=Egypt`
      );
          console.log();
          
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
  }, [changeCity]);

  return (
    <>
      <storeContext.Provider value={{apiFetching,setChangeCity,changeCity}}>
        {apiFetching.loading && <>
        <div className="spinner"><MoonLoader
          size={"100px"}
          color="#f5f5f5ff"
        /></div>
          </> }
        {!apiFetching.loading && apiFetching.error && (
          <p>{!apiFetching.erorr}</p>
        )}
        {!apiFetching.loading && apiFetching.post?.data?.timings && children}
      </storeContext.Provider>
    </>
  );
};

export default ContextApiFetching;
