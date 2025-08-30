import React from 'react';


class ClickCounter extends React.Component {
constructor(props) {
super(props);
// initialize counter to 0
this.state = { count: 0 };
// bind handler so `this` works inside it
this.handleClick = this.handleClick.bind(this);
}


handleClick() {
// use functional setState form to avoid stale state
this.setState((prevState) => ({ count: prevState.count + 1 }));
}


render() {
const { count } = this.state;


return (
<div className="click-counter-root">
<h1>Click Counter</h1>
<p className="count-text">You've clicked <strong>{count}</strong> {count === 1 ? 'time' : 'times'}.</p>
<button
className="counter-button"
onClick={this.handleClick}
aria-label="Increment counter"
>
Click me
</button>
</div>
);
}
}


export default ClickCounter;
