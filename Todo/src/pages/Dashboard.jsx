import Sidebar from "../components/Sidebar";
function Dashboard() {
  return (
    <div className="container">
      <Sidebar />
      <div className="main-content">
        <h1>Important</h1>
        <p className="subtitle"> Focus on what matters most today.</p>
        <div className="add-task">
          <input type="text" placeholder="Add an important task..." />
          <button>Add</button>
        </div>
        <div className="task">
          <div className="left">
            <input type="checkbox" />
            <span>Review Q3 strategic Roadmap and ORIs</span>
          </div>
          <div className="right">
            <span className="tag">Work</span>
          </div>
        </div>
        <div className="task">
          <div className="left">
            <input type="checkbox" />
            <span>Prepare presentation</span>
          </div>
          <div className="right">
            <span className="tag">Project Alpha</span>
          </div>
        </div>
        <div className="task">
          <div className="left">
            <input type="checkbox" />
            <span>Submit final Budget report for approval</span>
          </div>
          <div className="right">
            <span className="tag">Finance</span>
          </div>
        </div>

        <div className="cards">
          <div className="card blue">
            <h3> priority management </h3>
            <p>Your critical path is currently foucsed on 4 key deliverables</p>
          </div>
          <div className="card green">
            <h2> DIGITAL ZEN </h2>
            <h3>Clarify your Day</h3>
            
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
