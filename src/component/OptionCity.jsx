// ال component دا بيجيب اسماء الدول وفيه كمان api بتعملي ترجمه للدول دي
// 
// 
// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import ApiFetching from "./ApiFetching";

// const OptionCity = () => {
//   const [countrys, setCountrys] = useState([]);
//   const [translat, setTranslat] = useState({});
//   useEffect(() => {
//     const fetchCounrtys = async () => {
//       const fetchDataCountrys = await axios.get(
//         "https://countriesnow.space/api/v0.1/countries/flag/images"
//       );
//       setCountrys(fetchDataCountrys.data?.data);
//     };
//     fetchCounrtys();
//   }, []);
//   console.log(countrys);
  
//   const translateName = async (name) => {
//     const res = await fetch("https://libretranslate.com/translate", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         q: name,
//         source: "en",
//         target: "ar",
//       }),
//     });
//     const data = await res.json();
//     return data.translatedText;
//   };
//   useEffect(()=>{
//     countrys.forEach(async(country)=>{
//         const arName = await translateName(country.name);
//         setTranslat((priv)=>{return {...priv,[country.name]:arName}})
//     })
//   },[countrys])
  
//   return (
//     <>
//       {countrys.map((country) => {
//         return (
//           <>
//             <option> {translat[country.name] || country.name}</option>
//           </>
//         );
//     })}
    
//     </>
//   );
// };

// export default OptionCity;
