
import userImg from "../../assets/user 1.png"
import flagImg from "../../assets/report 1.png"
import { useState } from "react";
const PlayerCard = ({player, setAvailableBalance,availeableBalance}) => {
    const [isSelected, setIsSelected] = useState(false)
    const handleSelected = (playerData)=>{
        const playerPrice = parseInt(playerData.price.split("USD").join("").split(",").join(""))
        if(availeableBalance < playerPrice){
            alert("Not Enough Money!!")
            return
        }
        setIsSelected(true)
        setAvailableBalance(availeableBalance - playerPrice )
    }
    return (
        <div className="card bg-base-100 shadow-sm p-4">
  <figure>
    <img className='w-full h-[300px] object-cover'
      src={player.player_image} />
  </figure>
  <div className="mt-4">
    <div className='flex'>
        <img src={userImg} alt="" /><h2 className="card-title ml-2">{player.player_name}</h2>
    </div>
 
<div className='flex justify-between mt-4 border-b-2 pb-1 border-gray-200'>
<div className='flex items-center'>
    <img className='w-[20px] h-[20px]' src={flagImg} alt="" />
    <span className='ml-2'>{player.player_country
}</span>
</div>
   <button className='btn'>{player.playing_role
}</button>
</div>

<div className='flex justify-between mt-4 '>
    <span className='font-bold'>Rating</span>
    <span>{player.rating}</span>
</div>
<div className='flex justify-between mt-4'>
    <span className='font-bold'>{player.batting_style}</span>
    <span>{player.bowling_style}</span>
</div>

    <div className="card-actions mt-4 flex justify-between items-center">
        <p className='font-bold'>Price: ${player.price}</p>
      <button disabled={isSelected} onClick={() =>{handleSelected(player)} } className="btn">{isSelected ? "Selected" : "Choose Player" }</button>
    </div>
  </div>
</div>
    );
};

export default PlayerCard;