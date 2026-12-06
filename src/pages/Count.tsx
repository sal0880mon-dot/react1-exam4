import { Button } from "@/components/ui/button"
import { useCount } from "@/store/Count"

const Count = () => {
    const {count,increamentCount,decreamentCount,removeAllCount}=useCount()
  return (
    <>
        <Button onClick={increamentCount}>+</Button>
        <span>{count}</span>
        <Button onClick={decreamentCount}>-</Button>
        <Button onClick={removeAllCount}>reset</Button>
    </>
  )
}

export default Count