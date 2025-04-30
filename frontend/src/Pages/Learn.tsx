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
      <div className="flex">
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
      <div className="others">
        <div className="discription bg-gray-800 text-white">
          <h2>1. Why Do Electric Bills Increase?</h2>
          <p>Your electricity bill depends on how much energy your home uses. Factors like using many high-power devices, leaving appliances running, or using old, inefficient equipment can cause your bill to rise.</p>
        </div>
        <div className="discription bg-gray-800 text-white">
          <h2>2. High Electricity Usage Appliances</h2>
          <p>Devices like air conditioners, electric heaters, water heaters, washing machines, and ovens use a lot of electricity. Monitoring and using them wisely helps reduce your bill.</p>
        </div>
        <div className="discription bg-gray-800 text-white">
          <h2>3. Standby Power Consumption</h2>
          <p>Many devices consume power even when turned off, like TVs, computers, and chargers. This is called "phantom load." Unplugging them can save energy and reduce costs.</p>
        </div>
        <div className="discription bg-gray-800 text-white">
          <h2>4. Lighting and Bill Impact</h2>
          <p>Using traditional incandescent bulbs can increase electricity consumption. Switching to LED bulbs can save up to 80% of the energy used for lighting.</p>
        </div>
        <div className="discription bg-gray-800 text-white">
          <h2>5.  Energy Efficiency Tips</h2>
          <p>Use energy-saving appliances, turn off lights when not in use, and set your AC at 24°C in summer. Small changes can lead to big savings on your electric bill.</p>
        </div>
        <div className="discription bg-gray-800 text-white">
          <h2>6. Understanding Your Meter Reading</h2>
          <p>Your electric meter tracks how much electricity you use. The number shown reflects total kilowatt-hours (kWh) consumed, which is multiplied by your rate to calculate your bill.</p>
        </div>
      </div>
    </div>
  )
}

export default Learn