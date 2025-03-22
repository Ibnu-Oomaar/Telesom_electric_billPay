import "../Styles/Components/goals.scss"

function Goals() {
  return (
    <div className="goals_page">
        <div className="close_to">
        <div className="problem">
            <div>
            <h2>Problem:</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br /> Ducimus sequi reprehenderit 👉 at molestiae sed rerum nemo
            <br /> nobis eveniet sunt fugiat, tenetur quasi quas, consequatur
            <br /> obcaecati quaerat 👉 suscipit aperiam ipsa neque.</p>
            </div>
            <div className="image">
                <img src="/team.jpeg" />
            </div>
        </div>
        <div className="goals">
            <div className="image">
                <img src="/phone.jpeg" />
            </div>
            <div>
            <h2>Goals:</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
            <br /> Ducimus sequi reprehenderit at molestiae sed rerum nemo
            <br /> nobis eveniet sunt fugiat, tenetur quasi quas, consequatur
            <br /> obcaecati quaerat suscipit aperiam ipsa neque.</p>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Goals