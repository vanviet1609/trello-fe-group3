import { useEffect, useState } from "react";
import { getCard } from "../services/api";
import Card from "./Card";


function ListCard({ list }) {
    // console.log(list);
    // console.log(list)
    // console.log(cards);
    return (
        <div className="list-card bg-slate-600 rounded-2xl shadow-md w-72 flex flex-col">
            <div className="list-name px-4 py-3 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800 truncate">{list.title}</h2>
            </div>
            <div className="list-content flex-1 p-3 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
                {list.cards && list.cards.length > 0 ? (
                    list.cards.map((card) => (
                        <div
                            key={card._id || card.ind}
                            className="bg-white rounded-xl p-3 shadow hover:shadow-md transition-all cursor-pointer"
                        >
                            <h3 className="text-gray-800 font-medium text-sm">{card}</h3>
                        </div>
                        // <Card card={card} key={card._id}/>
                    ))
                ) : (
                    <p className="text-gray-400 text-sm italic text-center">
                        Chưa có thẻ nào
                    </p>
                )}
            </div>
        </div>
    )
}

export default ListCard;