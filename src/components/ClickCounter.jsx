import React, { Component } from "react";

class ClickCounter extends Component {
  constructor(props) {
    super(props);
    // Initialize counter state
    this.state = {
      count: 0,
    };
  }

  // Function to increment counter
  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    // Inline styling for button and counter
    const style = {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      marginTop: "50px",
      fontFamily: "Arial, sans-serif",
    };

    const buttonStyle = {
      padding: "10px 20px",
      borderRadius: "8px",
      border: "none",
      backgroundColor: "#4caf50",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      marginTop: "10px",
    };

    return (
      <div style={style}>
        <h2>Click Counter</h2>
        <p>Count: {this.state.count}</p>
        <button style={buttonStyle} onClick={this.handleClick}>
          Increment
        </button>
      </div>
    );
  }
}

export default ClickCounter;
