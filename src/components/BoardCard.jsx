import { useNavigate } from "react-router-dom";

function BoardCard({ board }) {
    const nav = useNavigate();
    function openBoard() {
        nav("/board/" + board._id)
    }

    return (
        <div
            onClick={openBoard}
            className="board-card relative w-64 h-40 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer">
            <div className="board-poster">
                <img src="" alt="" />
            </div>
            <div className="board-overlay absolute bottom-0 left-0 right-0 bg-black/40 text-white text-center py-2 backdrop-blur-sm">
                <button className="open-btn">{board.title}</button>
            </div>
        </div>
    )
}

export default BoardCard;