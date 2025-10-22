
import { Link } from "react-router-dom";
function Header2({ user,board}) {
  return (
    <div className="bg-[#1d2125] w-100 h-12 p-3 border-b bordered-box flex flex-row justify-between border-b-[#9fadbc29]">
      <div className="left justify-center items-center flex">
        <Link className="text-slate-50" to="/">Trello Clone</Link>
      </div>
      <div className="left justify-center items-center flex">
        <Link className="text-slate-50" to="/">{}</Link>
      </div>
      <div className="right flex items-center space-x-4">
        <span>{user.username}</span>
        <button className="btn btn-danger">
          <Link to="/logout">Dang Xuat </Link>
        </button>
      </div>
    </div>
  );
}

export default Header2;
