import "../Styles/Pages/learn.scss"

function Learn() {
  const electronOne = {
    "--time": "2s"
  } as React.CSSProperties;
  const electronTwo = {
    "--time": "2.5s"
  } as React.CSSProperties;
  const electronThree = {
    "--time": "3s"
  } as React.CSSProperties;
  return (
    <div className="learn bg-white dark:bg-gray-900">
      <div className="right_page">
        <div className="details">
          <h2>What is Electricity?</h2>
          <p>Electricity is a form of energy resulting from the movement of electrons through a conductor, such as a wire. It powers our homes, businesses, and technology, enabling lighting, heating, communication, and countless modern conveniences. Electricity can be generated from various sources including fossil fuels, nuclear energy, and renewable resources like solar, wind, and hydroelectric power. Proper management and understanding of electricity is essential for safety, efficiency, and sustainability.</p>
        </div>
      </div>
      <div className="left_page">
        <div className="atom">
        <div className="orbit"><span className="electron" style={electronOne}></span></div>
          <div className="orbit"><span className="electron" style={electronTwo}></span></div>
          <div className="orbit"><span className="electron" style={electronThree}></span></div>
          <div className="core"></div>
        </div>
      </div>
    </div>
  )
}

export default Learn