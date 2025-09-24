import { use } from "react";

import PlayerCard from "../playerCard/PlayerCard";


const AvailablePlayers = ({playerPromise,setAvailableBlance,AvailableBlance}) => {
    const playerData = use(playerPromise)
    console.log(playerData)

    return (

        <div className="max-w-[1200px] mx-auto mt-2 md:grid grid-cols-3">

        {
            playerData.map(player => <PlayerCard AvailableBlance={AvailableBlance} setAvailableBlance={setAvailableBlance} player={player}></PlayerCard>)
        }    

        
</div>
    );
};

export default AvailablePlayers;