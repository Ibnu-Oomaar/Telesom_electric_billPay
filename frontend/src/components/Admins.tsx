import { useDispatch, useSelector } from "react-redux"
import "../Styles/Components/admins.scss"
import { AppDispatch, RootState } from "@/redux/store"
import { useEffect } from "react";
import { adminsFn } from "@/redux/slice/list_all_admins.slice";
import { TiTick } from "react-icons/ti";

function Admins() {

    const dispatch = useDispatch<AppDispatch>();
    const adminsState = useSelector((state: RootState) => state.adminsSlice);
    const updateRoleState = useSelector((state: RootState) => state.update_role_Slice);

    useEffect(() => {
        dispatch(adminsFn());
    }, [updateRoleState.data.isSuccess])

  return (
    <div className="admins_page">

        <h2>Meet Our Administrators</h2>

        <div className="system">
        {adminsState.data?.ADMINS?.map((e) => 
            <div className="admins_user" key={e.id}>
            <div className="flex_div">
                <div className="profile" style={{border: e.profile ? "none": "1px solid #bbb"}}>
                {e.profile ? <img src={e.profile} />: <h2>{e.first_name[0].toUpperCase()}</h2>}
            </div>
            <div className="admin_details">
                <div className="name">
                <h2>{e.first_name}</h2>
                <div className="role"><TiTick /></div>
                </div>
            </div>
            </div>
            <small>{e.bio}</small>
        </div>
        )}
        </div>
    </div>
  )
}

export default Admins