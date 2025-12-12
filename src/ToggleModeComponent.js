import React from 'react';
import './App.css';
import sad from './sad.png';
import happy from './happy.png';

class ToggleMode extends React.Component {
  constructor(props) {
    super(props);
    // Initialize state with the happy image
    this.state = { pic: happy };
    this.mode = "happy"; // Initialize mode text
    
    // Bind the toggle function
    this.Toggle_Mode = this.Toggle_Mode.bind(this);
  }

  Toggle_Mode() {
    this.setState((prevState) => {
      if (prevState.pic === sad) {
        this.mode = "happy";
        return { pic: happy };
      } else if (prevState.pic === happy) {
        this.mode = "sad";
        return { pic: sad };
      }
    });
  }

  render() {
    return (
      <div>
        <h3>This is output of Task2: {this.mode}</h3>
        <button onClick={this.Toggle_Mode}>
          <img src={this.state.pic} alt="toggle emoji" style={{ width: '50px' }} />
        </button>
      </div>
    );
  }
}

export default ToggleMode;