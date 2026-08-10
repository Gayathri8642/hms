import React,{useState,useEffect} from 'react'
import axios from 'axios';

function useFetch(url) {
    const[data,setData]=useState([]);
    const[error,setError]=useState(null)
    const[load,setLoad]=useState(true)
    async function fetchData() {
        try{
            setLoad(true)
            const res=await axios.get(url)
            console.log(res.data)
            setData(res.data)
        }catch(error){
            setError(error)
        }finally{
            setLoad(false)
        }
        
    }
    useEffect(()=>{
        fetchData()
    },[])
  return {data,error,load}
}

export default useFetch
