import { useRecoilValue } from 'recoil';
import './App.css'
import { navAtoms, totalNotifications } from './atom';
import { Navbar } from './components/Navbar';
import { Todo } from './components/Todo';

function App() {
  const navAtom = useRecoilValue(navAtoms);
  const totalNotification = useRecoilValue(totalNotifications);

  return (
    <>
      <Navbar network={navAtom.network} jobs={navAtom.jobs} messages={navAtom.messages} notifications={navAtom.notifications} totalNotifications={totalNotification}></Navbar>
      <div className="flex justify-center items-center">
        <div className="mt-10 w-200">
          <Todo id={1}></Todo>
          <Todo id={3}></Todo>
          <Todo id={2}></Todo>
          <Todo id={2}></Todo>
          <Todo id={4}></Todo>
        </div>
      </div>
      
    </>
  )
}

export default App
