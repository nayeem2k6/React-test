import React, { useState } from 'react';
import userimg from "../../../assets/user-1.png"
import flagimg from "../../../assets/report-1.png"

const PlayerCard = ({player,setAvailableBlance,AvailableBlance}) => {
    const [isSelected,setisSelected] = useState(false)
    
    return (
        <div className="card p-4 bg-base-100 w-96 shadow-sm">
         <figure>
           <img
             src={player["player-image"]}
             alt="Shoes" />
         </figure>
         <div className="card-body">
           <div className="flex gap-2">
               <img src={userimg} alt="" /><h2 className="">{player.player_name}</h2>
           </div>
           <div className="flex justify-between border-b-1 border-b-gray-400 pb-2">
               <div className="flex gap-1 items-center">
                   <img className="w-[20px] h-[20px] " src={flagimg} alt="" />
                   <span>{player["player-country"]}</span>
               </div>
               <button className="btn">{player["player-role"]}</button>
           </div>
           <div className="flex justify-between mt-4">
               <span className="font-bold">{player["rating"]}</span>
               <span>${player["price"]}</span>
           </div>
           <div className="flex justify-between">
               <span className="font-bold">{player["batting-style"]}</span>
               <span>{player["bowling-style"]}</span>
           </div>
       
       
           <div className="flex justify-between items-center">
               <p>{player["price"]}</p>
             <button disabled={isSelected} onClick={()=>{
                setisSelected(true)
                setAvailableBlance(AvailableBlance -player.price )
             }} className="btn">{isSelected===true?"Selected":"Choose Player"}</button>
           </div>
         </div>
         </div>
    );
};

export default PlayerCard;