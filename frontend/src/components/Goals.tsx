import "../Styles/Components/goals.scss"

function Goals() {

  return (
    <div className="goals_page">
        <div className="close_to">
        <div className="problem">
            <div>
            <h2>Problem:</h2>
            <p>Currently, paying electricity bills in Somalia often involves
              <br /> physically visiting a payment center, waiting in line, and
              <br /> completing manual paperwork. This process can be time- 
              <br /> consuming and inconvenient for customers.</p>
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
            <p>The proposed electronic bill payment system will provide
                <br /> a faster and more convenient way for customers to pay
                <br /> their bills. It includes features like secure login, bill
                <br /> viewing, online payment, payment confirmation,
                <br /> payment history, and email notifications.</p>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Goals