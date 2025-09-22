import { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface protect_router_payload {
    isAllowed: boolean;
    redirectPath: string;
    scopePath: string;
    children: ReactNode;
}

function Protect_router({isAllowed, redirectPath, scopePath,  children}: protect_router_payload) {
  if(isAllowed) {
    return <Navigate to={scopePath} replace />
  }else {
    return <Navigate to={redirectPath} replace />
  }
  return <div>{children}</div>
}

export default Protect_router