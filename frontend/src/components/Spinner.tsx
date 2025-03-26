import "../Styles/Components/spinner.scss"

function Spinner() {
  return (
    <div className="dot-spinner">
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
        <div className="dot-spinner__dot before:bg-black dark:before:bg-white"></div>
    </div>
  )
}

export default Spinner