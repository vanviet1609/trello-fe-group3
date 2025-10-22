import { useEffect, useState } from "react";
import { getCard } from "../services/api";


function Card({ card }) {
    const [cards, setCards] = useState([]);
    const [err, setErr] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCard = async () => {
            try {
                const c = await getCard(card);
                setCards(c);
            } catch (err) {
                console.log(err)
                setErr("Fail to load user")
            } finally {
                setLoading(false)
            }
        }
        loadCard();
    }, [])
    // console.log(cards);
    return (
        <div>
            <div
                
                className="bg-white rounded-xl p-3 shadow hover:shadow-md transition-all cursor-pointer"
            >
                <h3 className="text-gray-800 font-medium text-sm"></h3>
            </div>
        </div>
    )
}

export default Card;