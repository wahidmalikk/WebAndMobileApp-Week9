import React from 'react';
import './App.css';
import like7 from './like7.png';
import Love from './Love.png';
import happy from './happy.png';

class FacebookEmojiCounter extends React.Component {
  constructor(props) {
    super(props);
    // Initialize state to 0
    this.state = { number: 0 };
    
    // Bind the increment function to 'this'
    this.increment = this.increment.bind(this);
    
    // Determine which picture to use based on the 'type' prop
    this.pic = null;
    if (this.props.type === "Love") {
      this.pic = Love;
    } else if (this.props.type === "Like") {
      this.pic = like7;
    } else if (this.props.type === "happy") {
      this.pic = happy;
    }
  }

  increment() {
    // Update state based on previous state
    this.setState((prevState) => {
      return { number: prevState.number + 1 };
    });
  }

  render() {
    return (
      <div>
        {/* Display current count and type */}
        <h5>It is {this.state.number} {this.props.type}.</h5>
        
        {/* Button with click handler */}
        <button onClick={this.increment}>
          <img src={this.pic} alt="emoji" style={{ width: '50px' }} />
          <b>{this.state.number}</b>
        </button>
      </div>
    );
  }
}

export default FacebookEmojiCounter;