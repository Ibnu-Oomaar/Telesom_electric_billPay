import { Button } from "@/components/ui/button"
import "../Styles/Pages/not_found.scss"
import { useNavigate } from "react-router-dom"

function NotFound() {
    
    const navigate = useNavigate();

  return (
    <div className="notFound">
        <div className="detail">
        <div className="img">
            <img src="/404.png" />
        </div>
        <div className="text">
            <h2>404</h2>
            <Button onClick={() => navigate("/")}>Back to home</Button>
        </div>
        </div>
    </div>
  )
}

export default NotFound