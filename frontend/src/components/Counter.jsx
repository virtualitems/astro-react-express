import Text from './Text';
import Button from './Button';

import { useCounter } from '../hooks/counter.mjs';

export default function Counter() {
  const { count, increment, decrement, reset } = useCounter(0, { step: 6 });

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <Text className="text-2xl" content={count} />
      <div className="flex gap-2 mt-2">
        <Button color="green" onClick={increment}>Increment</Button>
        <Button color="gray" onClick={reset}>Reset</Button>
        <Button color="blue" onClick={decrement}>Decrement</Button>
      </div>
    </div>
  );
}
