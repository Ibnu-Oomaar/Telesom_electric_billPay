import { useDispatch, useSelector } from "react-redux"
import "../Styles/Pages/admins.scss"
import { AppDispatch, RootState } from "@/redux/store"
import { useEffect } from "react";
import { adminsFn } from "@/redux/slice/list_all_admins.slice";
import { TiTick } from "react-icons/ti";

function Admins() {

    const dispatch = useDispatch<AppDispatch>();
    const adminsState = useSelector((state: RootState) => state.adminsSlice);

    useEffect(() => {
        dispatch(adminsFn());
    }, [])

  return (
    <div className="admins_page">

        <h2>Meet Our Administrators</h2>

        <div className="system">
        {adminsState.data?.ADMINS?.map((e) => 
            <div className="admins_user bg-black text-white dark:bg-white dark:text-black" key={e.id}>
            <div className="profile" style={{border: e.profile ? "none": "1px solid #bbb"}}>
                {e.profile ? <img src={e.profile} />: <h2>{e.first_name[0].toUpperCase()}</h2>}
            </div>
            <div className="admin_details">
                <div className="name">
                <h2>{e.first_name}</h2>
                <div className="role"><TiTick /></div>
                </div>
                <p>{e.email}</p>
            </div>
        </div>
        )}
        </div>
    </div>
  )
}

export default Admins