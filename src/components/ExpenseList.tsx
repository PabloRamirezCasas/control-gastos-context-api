import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import ExpenseDetail from "./ExpenseDetail"


export default function ExpenseList() {

    const {state} = useBudget()
    const filteredExpenses = useMemo( () => state.currentCategory ? state.expenses.filter( expense => expense.category ===  state.currentCategory): state.expenses, [state.expenses,state.currentCategory])
    const isEmpty = useMemo( () => filteredExpenses.length === 0, [filteredExpenses])
  return (
    <div className="mt-10 bg-white shadow-lg rounded-lg p-10">
        {isEmpty? <p className="text-gray-600 font-bold text-2xl">No hay gastos</p>: 
        (
            <>
                <p className="text-gray-600 text-2xl font-bold my-5">
                    Listado de Gastos: 
                </p>

                {filteredExpenses.map( expense => (
                    <ExpenseDetail
                        expense = {expense}
                        key={expense.id}
                    />

                ))}
            </>
        )
            
        }
    </div>
  )
}
