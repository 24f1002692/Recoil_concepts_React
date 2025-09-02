import { useRecoilValue } from "recoil";
import { todoAtomFamily } from "../atom";

export function Todo({id}){
    const currentTodo = useRecoilValue(todoAtomFamily(id));

    if (!currentTodo) {
        return <div className="bg-red-100 b-1 flex justify-center items-center mb-2 h-10 text-black font-mono rounded-lg"> No todo found</div>;
    }

    return (
        <>
            <div className="b-1 flex justify-center items-center mb-2 h-10 text-black bg-emerald-300 font-mono rounded-lg">
                <div>{currentTodo.title}</div>
                <div>{currentTodo.description}</div>
            </div>
        </>
    )
}