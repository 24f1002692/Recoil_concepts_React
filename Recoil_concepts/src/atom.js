import { atom, atomFamily, selector, selectorFamily } from 'recoil';
import axios from 'axios'

export const navAtoms = atom({
    key: 'navAtoms',
    default: selector({
        key: 'navAtomDefaultValues',
        get: async() => {
            try{
                 const res = await axios.get('http://localhost:3000/notifications')
                return res.data.notifications
            }catch(err){
                console.log(err);
                return {
                    network: 0,
                    jobs:0,
                    messages:0,
                    notifications:0
                }
            }
        }
    })
});


// value-key of the selector is a function with get object pass as a parameter
export const totalNotifications = selector({
    key: 'navAtomsSelector',
    get: ({get}) => {
        const navAtomsData = get(navAtoms)
        return navAtomsData.network + navAtomsData.jobs + navAtomsData.messages + navAtomsData.notifications
    }
})



// atom family 
export const todoAtomFamily = atomFamily({
    key: 'todoAtomFamily',
    default: selectorFamily({
        key: 'todoSelectorFamily',
        get: (id) => async() => {    // get method is an arrow function that id as a parameter and return a async func
            try{
                const res = await axios.get(`http://localhost:3000/allTodos/${id}`)
                return res.data.todo
            }catch(err){
                console.log(err)
                return null
            }
        }
    })
})