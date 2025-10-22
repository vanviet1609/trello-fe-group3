import { useContext, useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Plus, X } from "react-feather";
import { Popover } from "react-tiny-popover";
import { BoardContext } from "../context/BoardContext";
import { getAllBoard, createBoard, getUser } from "../services/api";
const Sidebar = () => {
  const [user, setUser] = useState(); // store resolved data
  useEffect(() => {
    async function getUserInfo() {
      const res = await getUser();
      setUser(res.data.data._id); // set resolved value in state
    }
    getUserInfo();
  }, []);
  // console.log(user);
  const [boardList, setBoardList] = useState([]); // store resolved data
  useEffect(() => {
    async function getBoardList() {
      const res = await getAllBoard();
      setBoardList(res.data.data); // set resolved value in state
    }
    getBoardList();
  }, [boardList]);

  const blankBoard = {
    title: "",
  };
  const [boardData, setBoarddata] = useState(blankBoard);
  const [collapsed, setCollapsed] = useState(false);
  const [showpop, setShowpop] = useState(false);
  const { allboard, setAllBoard } = useContext(BoardContext);

  const setActiveboard = (i) => {
    let newBoard = { ...allboard, boards: boardList };
    newBoard.active = i;
    setAllBoard(newBoard);
  };

  const addBoard = () => {
    createBoard(boardData);
    setBoarddata(blankBoard);
    setShowpop(!showpop);
  };

  return (
    <div
      className={`bg-[#121417] h-[calc(100vh-3rem)] border-r border-r-[#9fadbc29] transition-all linear duration-500 flex-shrink-0 ${
        collapsed ? "w-[42px]" : "w-[280px]"
      }`}
    >
      {collapsed && (
        <div className="p-2">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hover:bg-slate-600 rounded-sm"
          >
            <ChevronRight size={18}></ChevronRight>
          </button>
        </div>
      )}
      {!collapsed && (
        <div>
          <div className="workspace p-3 flex justify-between border-b border-b-[#9fadbc29]"></div>
          <div className="boardlist">
            <div className="flex justify-between px-3 py-2">
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="hover:bg-slate-600 rounded-sm p-1"
              >
                <ChevronLeft size={18}></ChevronLeft>
              </button>
              <h6>Your Boards</h6>

              <Popover
                isOpen={showpop}
                align="start"
                positions={["right", "top", "bottom", "left"]} // preferred positions by priority
                content={
                  <div className="ml-2 p-2 w-60 flex flex-col justify-center items-center bg-slate-600 text-white rounded">
                    <button
                      onClick={() => setShowpop(!showpop)}
                      className="absolute right-2 top-2 hover:bg-gray-500 p-1 rounded"
                    >
                      <X size={16}></X>
                    </button>
                    <h4 className="py-3">Create Board</h4>

                    <div className="mt-3 flex flex-col items-start w-full">
                      <label htmlFor="title">
                        Board Title <span>*</span>
                      </label>
                      <input
                        value={boardData.title}
                        onChange={(e) =>
                          setBoarddata({ ...boardData, title: e.target.value })
                        }
                        type="text"
                        className="mb-2 h-8 px-2 w-full bg-gray-700"
                      />
                      <input
                        value={(boardData.id = user)}
                        type="text"
                        hidden
                        readOnly
                      />

                      <button
                        onClick={() => addBoard()}
                        className="w-full rounded h-8 bg-slate-700 mt-2 hover:bg-gray-500"
                      >
                        Create
                      </button>
                    </div>
                  </div>
                }
              >
                <button
                  onClick={() => setShowpop(!showpop)}
                  className="hover:bg-slate-600 p-1 rounded-sm"
                >
                  <Plus size={16}></Plus>
                </button>
              </Popover>
            </div>
          </div>
          {/* <ul>
            {allboard.boards &&
              allboard.boards.map((x, i) => {
                return (
                  <li key={i}>
                    <button
                      onClick={() => setActiveboard(i)}
                      className="px-3 py-2 w-full text-sm flex justify-start align-baseline hover:bg-gray-500"
                    >
                      <span
                        className="w-6 h-max rounded-sm mr-2"
                        style={{ backgroundColor: `${x.bgcolor}` }}
                      >
                        &nbsp;
                      </span>
                      <span>{x.name}</span>
                    </button>
                  </li>
                );
              })}
          </ul> */}
          <ul>
            {boardList.length > 0 &&
              boardList.map((x, i) => (
                <li key={i}>
                  <button
                    onClick={() => setActiveboard(i)}
                    className="px-3 py-2 w-full text-sm flex justify-start align-baseline hover:bg-gray-500"
                  >
                    <span className="w-6 h-max rounded-sm mr-2">&nbsp;</span>
                    <span>{x.title}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
