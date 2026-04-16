import React, { Component } from "react";

class TodoItems extends Component {
	constructor(props) {
		super(props);
		this.createTasks = this.createTasks.bind(this);
	}

	// 🧾 Create each task item
	createTasks(item) {
		return (
			<li key={item.key}>
				
				{/* Task text */}
				<span
					style={{ marginRight: "10px", cursor: "pointer" }}
					onClick={() => this.props.delete(item.key)}
				>
					{item.text}
				</span>

				{/* ✏️ Edit button */}
				<button onClick={() => this.props.edit(item)}>
					Edit
				</button>

				{/* 🗑️ Delete button (optional but better UX) */}
				<button onClick={() => this.props.delete(item.key)}>
					Delete
				</button>

			</li>
		);
	}

	render() {
		var todoEntries = this.props.entries;
		var listItems = todoEntries.map(this.createTasks);

		return <ul className="theList">{listItems}</ul>;
	}
}

export default TodoItems;

