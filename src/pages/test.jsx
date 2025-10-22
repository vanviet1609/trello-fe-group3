export default function ListCard({ list }) {
  return (
    <div className="list-card bg-slate-600 rounded-2xl shadow-md w-72 flex flex-col">
      {/* Tên list */}
      <div className="list-name px-4 py-3 border-b border-gray-400 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white truncate">{list.title}</h2>
      </div>

      {/* Nội dung các card */}
      <div className="list-content flex-1 p-3 space-y-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-transparent">
        {list.cards && list.cards.length > 0 ? (
          list.cards.map((card) => (
            <div
              key={card._id || card.id}
              className="bg-white rounded-xl p-3 shadow hover:shadow-md transition-all cursor-pointer"
            >
              <h3 className="text-gray-800 font-medium text-sm">{card.title}</h3>
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm italic text-center">
            Chưa có thẻ nào
          </p>
        )}
      </div>
    </div>
  );
}
