import axios from "axios";
import { createContext, useContext, useState } from "react";
import products from "../data/products";
export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const [data, setData] = useState([])

    // fetching all products from api
    // const fetchAllProducts = async () => {
    //     try {
    //        const res = await axios.get('https://api.escuelajs.co/api/v1/products?offset=0&limit=100')
    //        console.log(res);
    //        const productsData = res.data;
    //        setData(productsData);
           
    //     } catch (error) {
    //         console.log(error);

    //     }
    // }
// const fetchAllProducts = async () => {
//   try {
//     const res = await axios.get(
//     //   "https://api.escuelajs.co/api/v1/products?offset=0&limit=100"
//       "https://fakestoreapi.in/api/products?limit=150"
//     );

//     console.log(res.data);
//     console.log(Array.isArray(res.data));

//     setData(res.data);
//   } catch (error) {
//     console.log(error);
//   }
// };
const fetchAllProducts = () => {
    setData(products);
};
    const getUniqueCategory = (data, property) =>{
        let newVal = data?.map((curElem) =>{
            return curElem[property]
        })
        newVal = ["All",...new Set(newVal)]
        return newVal
      }
    
      const categoryOnlyData = getUniqueCategory(data, "category")
      const brandOnlyData = getUniqueCategory(data, "brand")
    return <DataContext.Provider value={{ data, setData,fetchAllProducts, categoryOnlyData, brandOnlyData }}>
        {children}
    </DataContext.Provider>
}

export const getData = ()=> useContext(DataContext)
