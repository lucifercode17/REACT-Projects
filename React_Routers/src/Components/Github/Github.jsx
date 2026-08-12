import React from "react";
import { useLoaderData } from "react-router"; 
function Github(){

  const data = useLoaderData(githubInfoLoder);
  return(
    <div className="text-center text-3xl bg-green-600 p-4">GitHub Follower {data.followers}</div>

  );
}
export default Github;

export const githubInfoLoder = async () =>{
  const respone = await fetch('https://api.github.com/users/lucifercode17')
  return respone.json();
}