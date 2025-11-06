import { useContext, useEffect, useRef, useState } from "react";
import "./App.css";
import ApiFetching from "./component/ApiFetching";
import Salawat from "./component/Salawat";
import ContextApiFetching, { storeContext } from "./ContextApiFetching";
import OptionCity from "./component/OptionCity";

function App() {
  const {apiFetching,setChangeCity,changeCity} = useContext(storeContext);
  
  const timing = apiFetching.post?.data;
  console.log(timing);
  
  
  const timingRef = [
    { appointment: "الفجر", time: timing.timings?.Fajr + "AM" },
    { appointment: "الشروق", time: timing.timings?.Sunrise + "AM" },
    { appointment: "الظهر", time: timing.timings?.Dhuhr + "PM" },
    { appointment: "العصر", time: timing.timings?.Asr + "PM" },
    { appointment: "المغرب", time: timing.timings?.Maghrib + "PM" },
    { appointment: "العشاء", time: timing.timings?.Isha + "PM" },
  ];
  const cityes = [
    { nameEn: "cairo", nameAr: "القاهره" },
    { nameEn: "aswan", nameAr: "اسوان" },
    { nameEn: "oksor", nameAr: "الاقصر" },
    { nameEn: "tanta", nameAr: "طنطا" },
    { nameEn: "mansora", nameAr: "المنصوره" },
  ];
  return (
    <>
    
      <section>
        <div className="container">
          <div className="top_sec">
            <div className="city">
              <h3>المدينه</h3>
              <select value={changeCity} onChange={(e) => setChangeCity(e.target.value)}>
                {cityes.map((cityName, index) => {
                  return (
                    <option key={index} value={cityName.nameEn}>
                      {cityName.nameAr}
                    </option>
                  );
                })}

                {/* <OptionCity/> */}
              </select>
            </div>
            <div className="date">
              <h3>التاريخ</h3>
              <p>{timing.date?.gregorian?.date}</p>
            </div>
          </div>
          {timingRef.map((time, index) => {
            return (
              <Salawat
              key={index}
              appointment={time.appointment}
              time={time.time}
              />
            );
          })}
        </div>
      </section>
    </>
  );
}

export default App;
