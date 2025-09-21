import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';
const AvailablePlayer = ({playersPromise, setAvailableBalance,availeableBalance}) => {
    const playerData = use (playersPromise)
    console.log(playerData)
    return (
        <div class="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
{
    playerData.map(player => <PlayerCard availeableBalance={availeableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard> )
}
        </div>
    );
};

export default AvailablePlayer;