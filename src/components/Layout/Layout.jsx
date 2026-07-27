import React,{useState,useEffect} from "react";
import Navbar from "../Navbar/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import axios from "axios";

export default function Layout() {
  const [posts, setPosts] = useState([]);


  async function getPosts() {
  try {
    const resp = await axios.get(`${import.meta.env.BASE_URL}posts.json`);
    console.log(resp.data);
    setPosts(resp.data.posts);
  } catch (err) {
    console.error(err);
  }
}

  useEffect(() => {
    getPosts();
  }, []);
  

  return (
    <>
      <Navbar />

    <Outlet context={{posts }}/>

      <Footer />
    </>
  );
}
