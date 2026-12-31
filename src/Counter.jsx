
import { Button } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, reset, incrementByAmount } from './Redux/slice/counterslice'
import { useState } from 'react'

function Counter() {

  const count = useSelector(state => state.counterReducer.count)
  const dispatch = useDispatch()
  const [amount, setAmount] = useState("")

  const handleIncrement=()=>{
    if (amount=="") {
      alert("Please Provide values")
    } else {
      dispatch(incrementByAmount(Number(amount)))
      setAmount("")
    }
  }
  return (
    <div>
      <h1 className='text-center fw-bolder mt-5 text-warning'>Counter-Application</h1>
      <div className='container border brder-dark mt-2 p-5 rounded w-50'>
        <h2 className='text-center mt-5' >{count}</h2>
        <div className='d-flex justify-content-around mt-5'>
          <Button variant='success' onClick={() => dispatch(increment())}>Increment</Button>
          <Button variant='danger' onClick={() => dispatch(reset())}>Reset</Button>
          <Button variant='warning' onClick={() => dispatch(decrement())}>Decrement</Button>

        </div>
        <div className='d-flex mt-5 p-3'>
          <input onChange={e => setAmount(e.target.value)} type="text" className='form-control' placeholder='enter Amount' />
          <Button onClick={handleIncrement} className='btn btn-primary m-2'>Increment By Amount</Button>
        </div>


      </div>
    </div>
  )
}

export default Counter
