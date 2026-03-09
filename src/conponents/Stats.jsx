export default function Stats({ todos }) {
  const totalNumOfItmes = todos.length;
  const totalNumOfPackedItems = todos.filter((todo) => todo.packed).length;
  const percetageOfItemPacked = (totalNumOfPackedItems / totalNumOfItmes) * 100;

  if (percetageOfItemPacked === 100)
    return <div className="stats">You got everything! Ready to go ✈️</div>;

  if (totalNumOfItmes > 0)
    return (
      <div className="stats">
        💼 You have {totalNumOfItmes} items on your list, and you already packed{" "}
        {totalNumOfPackedItems} ({Math.round(percetageOfItemPacked)}%)
      </div>
    );

  return (
    <div className="stats">Start adding some items to your packing list 🚀</div>
  );
}
