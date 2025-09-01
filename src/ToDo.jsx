import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addStudentTask, removeStudentTask, updateStudentTask } from "./Store"
import { MdEdit, MdDelete, MdAdd, MdSave, MdCancel } from 'react-icons/md';
function ToDo() {
    const [studentTask, setStudentTask] = useState("");
    const [editStudentIndex, setEditStudentIndex] = useState(null);

    const studentTaskList = useSelector((state) => state.task);
    console.log("studentTaskList", studentTaskList);

    const dispatch = useDispatch();

    const handleStudentSubmit = (e) => {
        e.preventDefault();
        if (editStudentIndex !== null) {
            dispatch(updateStudentTask(editStudentIndex, studentTask));
            setEditStudentIndex(null);
        } else {
            dispatch(addStudentTask(studentTask));
        }
        setStudentTask("");
    };

    const handleStudentDelete = (index) => {
        if (window.confirm('Are you sure you want to delete this student task?')) {
            dispatch(removeStudentTask(index));
        }
    };

    const handleStudentEdit = (index, value) => {
        setEditStudentIndex(index);
        setStudentTask(value);
    };

    return (
        <div className="todo-container">
            <h1>Student Task List</h1>
            <form className="todo-form" onSubmit={handleStudentSubmit}>
                <input type="text" placeholder="Enter student task" value={studentTask} onChange={e => setStudentTask(e.target.value)} required />
                <button type="submit" title={editStudentIndex !== null ? "Save" : "Add task"} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {editStudentIndex !== null ? <MdSave size={22} /> : <MdAdd size={22} />}
                </button>
                {editStudentIndex !== null && (
                    <button type="button" title="Cancel" onClick={() => { setEditStudentIndex(null); setStudentTask(""); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <MdCancel size={22} />
                    </button>
                )}
            </form>
            <ul className="todo-list">
                {studentTaskList.map((studentTaskData, ind) => (
                    <li key={ind}>
                        <span>{ind + 1}. {studentTaskData}</span>
                        <div>
                            <button onClick={() => handleStudentEdit(ind, studentTaskData)} title="Edit" style={{ background: 'none', border: 'none', padding: 0, marginLeft: '0.5rem', cursor: 'pointer' }}>
                                <MdEdit size={22} color="#ff7e5f" />
                            </button>
                            <button onClick={() => handleStudentDelete(ind)} title="Delete" style={{ background: 'none', border: 'none', padding: 0, marginLeft: '0.5rem', cursor: 'pointer' }}>
                                <MdDelete size={22} color="#ff7e5f" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
// ...existing code...
}

export default ToDo