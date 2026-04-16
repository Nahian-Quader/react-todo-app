import React, { Component } from "react";
import TodoItems from "./TodoItems";

class TodoList extends Component {
	constructor(props) {
		super(props);

		this.state = {
			items: [],
			editKey: null,
			editText: ""
		};

		this.addItem = this.addItem.bind(this);
		this.deleteItem = this.deleteItem.bind(this);
		this.deleteAll = this.deleteAll.bind(this);
		this.editItem = this.editItem.bind(this);
		this.saveEdit = this.saveEdit.bind(this);
	}

	// ➕ Add item
	addItem(e) {
		if (this._inputElement.value !== "") {
			var newItem = {
				text: this._inputElement.value,
				key: Date.now()
			};

			this.setState((prevState) => {
				return {
					items: prevState.items.concat(newItem)
				};
			});

			this._inputElement.value = "";
		}

		e.preventDefault();
	}

	// 🗑️ Delete single item
	deleteItem(key) {
		var filteredItems = this.state.items.filter(function (item) {
			return item.key !== key;
		});

		this.setState({
			items: filteredItems
		});
	}

	// 🗑️ Delete all items
	deleteAll() {
		this.setState({
			items: []
		});
	}

	// ✏️ Start editing item
	editItem(item) {
		this.setState({
			editKey: item.key,
			editText: item.text
		});
	}

	// 💾 Save edited item
	saveEdit() {
		const updatedItems = this.state.items.map((item) => {
			if (item.key === this.state.editKey) {
				item.text = this.state.editText;
			}
			return item;
		});

		this.setState({
			items: updatedItems,
			editKey: null,
			editText: ""
		});
	}

	render() {
		return (
			<div className="todoListMain">
				<div className="header">

					{/* Add Task Form */}
					<form onSubmit={this.addItem}>
						<input
							ref={(a) => (this._inputElement = a)}
							placeholder="enter task"
						/>
						<button type="submit">add</button>
					</form>

					{/* Delete All Button */}
					<button onClick={this.deleteAll}>
						Delete All Tasks
					</button>

					{/* Edit Input Section */}
					{this.state.editKey ? (
						<div>
							<input
								value={this.state.editText}
								onChange={(e) =>
									this.setState({ editText: e.target.value })
								}
							/>
							<button onClick={this.saveEdit}>
								Save
							</button>
						</div>
					) : null}

					{/* Todo List */}
					<TodoItems
						entries={this.state.items}
						delete={this.deleteItem}
						edit={this.editItem}
					/>
				</div>
			</div>
		);
	}
}

export default TodoList;
