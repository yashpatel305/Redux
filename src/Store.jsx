import {createStore} from 'redux'

const intialstate={
    task:[]
}


const add_to_list='add_to_list'
const remove_from_list='remove_from_list'
const update_task='update_task'

//reducer function - how to do & transfer all updated data to store
function fun_reducer(state=intialstate,action){

    switch (action.type) {
        case add_to_list:
            return {
                ...state,
                task: [...state.task, action.payload]
            }
        case remove_from_list:
            const newArray = state.task.filter((curtask, index) => index !== action.payload)
            return {
                ...state,
                task: newArray
            }
        case update_task:
            const updatedTasks = state.task.map((curtask, index) =>
                index === action.payload.index ? action.payload.value : curtask
            );
            return {
                ...state,
                task: updatedTasks
            }
        default:
            return state;
    }
}


//create store

export const  store=createStore(fun_reducer)
console.log(store);


//get store used to display store data
console.log("intialstate",store.getState());


export function addTask(task_name){
    return{
        type:add_to_list,
        payload:task_name
    }
}

export function removeTask(index){
    return{
        type:remove_from_list,
        payload:index
    }
}

export function updateTask(index, value){
    return {
        type: update_task,
        payload: { index, value }
    }
}

// Student-specific action creators
export function addStudentTask(task_name){
    return addTask(task_name);
}

export function removeStudentTask(index){
    return removeTask(index);
}

export function updateStudentTask(index, value){
    return updateTask(index, value);
}

//dispatch used to call reducer function
store.dispatch(addTask('code time'))

store.dispatch(addTask('break time'))

store.dispatch(removeTask(2))

export default fun_reducer;