import { useEffect, useState } from "react";
import { createList, getBoard, getList, getUser } from "../services/api";
import { useParams } from "react-router-dom";
import ListCard from "../components/ListCard";
import Header from "../components/Header";
import Header2 from "../components/Header2";

function BoardPage() {
    const bid = useParams();
    const [isAdding, setIsAdding] = useState(false);
    const [listTitle, setListTitle] = useState("");
    const [board,setBoard] = useState([]);
    const handleAddList = async () => {
        if (!listTitle.trim()) return; // bỏ qua nếu rỗng
        const nl = await createList({
            "title": listTitle,
            "bid": bid.id
        });
        setListTitle("");
        setIsAdding(false);
    };

    const [user, setUser] = useState([]);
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
    
    // console.log(board);
    useEffect(() => {
        const loadBoard = async () => {
            try {
                // console.log(bid.id)
                const b = await getBoard(bid.id);
                // console.log(b);
                setBoard(b.data.data);
            } catch (err) {
                console.log(err)
                setErr("Fail to load user")
            } finally {
                setLoading(false)
            }
        }
        loadBoard();
    }, [])
    console.log(board)
    // console.log(bid);
    const [lists, setLists] = useState([]);
    const [err, setErr] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadList = async () => {
            try {
                const l = await getList(bid.id);
                // console.log(l);
                setLists(l.data.data);
            } catch (err) {
                console.log(err)
                setErr("Fail to load user")
            } finally {
                setLoading(false)
            }
        }
        loadList();
    }, [lists])
    // console.log(lists)
    return (
        <div>
            <Header2 user={user} board={board}></Header2>
            <div className="flex flex-wrap gap-4 p-4 w-full h-full">
                {lists.map(
                    list => (<ListCard list={list} key={list._id} />)
                )}
                <div className="bg-slate-600 rounded-2xl shadow-md w-72 flex flex-col p-3">
                    {!isAdding ? (
                        // Khi chưa bấm: hiện nút "Thêm List"
                        <button
                            onClick={() => setIsAdding(true)}
                            className="flex flex-col items-center text-gray-300 hover:text-blue-400 font-medium text-base transition"
                        >
                            <span className="text-3xl leading-none mb-1">＋</span>
                            <span>Thêm List</span>
                        </button>
                    ) : (
                        // Khi bấm rồi: hiện form nhập tên list
                        <div className="flex flex-col gap-2">
                            <input
                                type="text"
                                value={listTitle}
                                onChange={(e) => setListTitle(e.target.value)}
                                placeholder="Nhập tên danh sách..."
                                autoFocus
                                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none text-gray-800"
                            />
                            <div className="flex gap-2">
                                <button
                                    onClick={handleAddList}
                                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                                >
                                    Tạo
                                </button>
                                <button
                                    onClick={() => setIsAdding(false)}
                                    className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
                                >
                                    Hủy
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default BoardPage;