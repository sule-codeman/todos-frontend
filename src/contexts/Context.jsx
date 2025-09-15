import { useState, useEffect, createContext } from "react";

import { checkCookies, fetchData } from "../utils/utils";

const DataContext = createContext();

export { DataContext };

function Context({ children }) {
  const [data, setData] = useState({});

  const loadData = () => {
    checkCookies().then((cookies) => {
      if (cookies) {
        fetchData().then((res) => res.json()).then((data) => setData(data));
      }
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const context = { data, loadData };

  return (
    <DataContext.Provider value={context}>{children}</DataContext.Provider>
  );
}

export default Context;
