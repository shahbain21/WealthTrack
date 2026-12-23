import "./ResourcesPage.css";
import Navbar from "../../Atoms/Navbar/Navbar";
import { Navigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../../Actions/auth";
import { deleteUserAssets } from "../../reducers/assets";

const ResourcesPage = () => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const username = useSelector(state => state.auth.username);

  if(!isAuthenticated) return <Navigate to="/"/>

   return (
    <div className="page loginPage">
      <Navbar active="Resources" />
      <h1>Resources</h1>

      <div className="ResourcesMainContainer">
        <div>
          <a href="https://coinmarketcap.com/" target="_blank" rel="noopener noreferrer">
            Cryptocurrency Tracker
          </a>
          <a href="https://www.nerdwallet.com/article/finance/budget-worksheet" target="_blank" rel="noopener noreferrer">
            Budget Planner
          </a>
        </div>

        <div>
          <a onClick={() => {
              if (!window.confirm("Delete your account and all of its assets? This can't be undone.")) return;
              dispatch(deleteUserAssets(username));
              dispatch(deleteUser(username));
          }}>Delete Account</a>
        </div>

        <div>
          <a href="mailto:shahbain23@gmail.com">Contact us</a>
        </div>
      </div>
    </div>
  );
}

export default ResourcesPage;