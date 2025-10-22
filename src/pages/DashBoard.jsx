import { useEffect, useState } from "react";
import Header from "../components/Header";
import { createBoard, getAllBoard, getUser } from "../services/api";
import Board from "../components/Board";
import BoardCard from "../components/BoardCard";
function DashBoard() {

  const [user, setUser] = useState([]);
  const [boards, setBoards] = useState([]);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [title, setBoardTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const nb = await createBoard({
      "title": title,
      "userId": user._id
    });
    setShowModal(false);
    setBoardTitle("");
  };
  //Lay user
  useEffect(() => {
    const loadUser = async () => {
      try {
        const u = await getUser();
        setUser(u.data.data);
      } catch (err) {
        console.log(err)
        setErr("Fail to load user")
      } finally {
        setLoading(false)
      }
    }
    loadUser();
  }, [])
  //Lay board
  useEffect(() => {
    const loadBoard = async () => {
      try {
        const b = await getAllBoard();
        setBoards(b.data.data);
      } catch (err) {
        console.log(err)
        setErr("Fail to load board")
      } finally {
        setLoading(false)
      }
    }
    loadBoard();
  }, [boards])


  // console.log(boards);

  return (
    <div>
      <Header user={user}></Header>
      <div className="flex flex-wrap gap-4 p-4 w-full h-full">
        {boards.map(
          board => (<BoardCard board={board} key={board._id} />)
        )}
        <div
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center w-72 h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border-2 border-dashed border-gray-300 hover:border-blue-400 hover:from-blue-50 hover:to-blue-100 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md">
          <button className="flex flex-col items-center text-gray-500 hover:text-blue-600 font-medium text-base">
            <span className="text-3xl leading-none mb-1">＋</span>
            <span>Thêm board</span>
          </button>
        </div>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 w-96 shadow-xl animate-fadeIn">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Thêm Board mới</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Tên board
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setBoardTitle(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    Tạo
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashBoard;
